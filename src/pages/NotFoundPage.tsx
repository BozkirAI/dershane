import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Badge,
  Button,
  Card,
  IconArrowLeft,
  IconBook,
  IconCompass,
  IconHome,
  IconPause,
  IconPlay,
  IconRotateCw,
  IconTrophy,
} from '../components/ui';
import { useStorage } from '../hooks';
import { usePageSeo } from '../seo';

const GRID_SIZE = 16;
const CELL_PX = 18;
const CANVAS_PX = GRID_SIZE * CELL_PX;
const TICK_MS = 125;
const SNAKE_BEST_KEY = 'dershane_snake_best_v1';

interface Point {
  x: number;
  y: number;
}

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type GameStatus = 'idle' | 'playing' | 'paused' | 'over';

const DIR_VECTORS: Record<Direction, Point> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const OPPOSITE_DIR: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

function readBestScore(): number {
  try {
    const raw = localStorage.getItem(SNAKE_BEST_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(score: number): void {
  try {
    localStorage.setItem(SNAKE_BEST_KEY, String(score));
  } catch {
    // ignore storage limits
  }
}

function createInitialSnake(): Point[] {
  return [
    { x: 8, y: 8 },
    { x: 7, y: 8 },
    { x: 6, y: 8 },
  ];
}

function spawnFood(snake: Point[]): Point {
  const occupied = new Set(snake.map((p) => `${p.x},${p.y}`));
  const free: Point[] = [];
  for (let y = 0; y < GRID_SIZE; y += 1) {
    for (let x = 0; x < GRID_SIZE; x += 1) {
      if (!occupied.has(`${x},${y}`)) {
        free.push({ x, y });
      }
    }
  }
  if (free.length === 0) return { x: 0, y: 0 };
  return free[Math.floor(Math.random() * free.length)];
}

function SnakeEasterEgg({ themeId }: { themeId: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const snakeRef = useRef<Point[]>(createInitialSnake());
  const foodRef = useRef<Point>({ x: 12, y: 8 });
  const dirRef = useRef<Direction>('RIGHT');
  const nextDirRef = useRef<Direction>('RIGHT');

  const [status, setStatus] = useState<GameStatus>('idle');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => readBestScore());

  const drawBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent))) {
      return;
    }
    let ctx: CanvasRenderingContext2D | null = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      return;
    }
    if (!ctx) return;

    const styles =
      typeof window !== 'undefined'
        ? getComputedStyle(document.documentElement)
        : null;
    const bg = styles?.getPropertyValue('--surface-2').trim() || '#f2f2f2';
    const border = styles?.getPropertyValue('--border').trim() || '#dcdcdc';
    const ink = styles?.getPropertyValue('--inv-bg').trim() || '#171411';
    const textMuted = styles?.getPropertyValue('--text-muted').trim() || '#666666';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CANVAS_PX, CANVAS_PX);

    // Subtle grid dots (low-RAM single-pass)
    ctx.fillStyle = border;
    for (let y = 0; y < GRID_SIZE; y += 1) {
      for (let x = 0; x < GRID_SIZE; x += 1) {
        ctx.fillRect(
          x * CELL_PX + CELL_PX / 2 - 0.5,
          y * CELL_PX + CELL_PX / 2 - 0.5,
          1,
          1,
        );
      }
    }

    // Food target (rounded square with outline)
    const food = foodRef.current;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.strokeRect(
      food.x * CELL_PX + 4,
      food.y * CELL_PX + 4,
      CELL_PX - 8,
      CELL_PX - 8,
    );
    ctx.fillStyle = ink;
    ctx.fillRect(
      food.x * CELL_PX + 6,
      food.y * CELL_PX + 6,
      CELL_PX - 12,
      CELL_PX - 12,
    );

    // Snake body
    const snake = snakeRef.current;
    snake.forEach((seg, idx) => {
      const pad = idx === 0 ? 1.5 : 2.5;
      ctx.fillStyle = idx === 0 ? ink : textMuted;
      ctx.fillRect(
        seg.x * CELL_PX + pad,
        seg.y * CELL_PX + pad,
        CELL_PX - pad * 2,
        CELL_PX - pad * 2,
      );
    });
  }, []);

  const resetGame = useCallback(
    (autoStart: boolean) => {
      const initial = createInitialSnake();
      snakeRef.current = initial;
      foodRef.current = spawnFood(initial);
      dirRef.current = 'RIGHT';
      nextDirRef.current = 'RIGHT';
      setScore(0);
      setStatus(autoStart ? 'playing' : 'idle');
      drawBoard();
    },
    [drawBoard],
  );

  const queueDirection = useCallback(
    (next: Direction) => {
      if (status === 'idle') {
        resetGame(true);
      } else if (status === 'paused') {
        setStatus('playing');
      }
      if (OPPOSITE_DIR[dirRef.current] !== next) {
        nextDirRef.current = next;
      }
    },
    [resetGame, status],
  );

  // Redraw when theme changes or on initial mount
  useEffect(() => {
    drawBoard();
  }, [drawBoard, themeId]);

  // Fixed-step loop ONLY when playing (0 CPU when idle/paused/over)
  useEffect(() => {
    if (status !== 'playing') return;

    const timer = window.setInterval(() => {
      const snake = snakeRef.current;
      const dir = nextDirRef.current;
      dirRef.current = dir;
      const vec = DIR_VECTORS[dir];
      const head = snake[0];
      const nextHead: Point = { x: head.x + vec.x, y: head.y + vec.y };

      // Wall collision
      if (
        nextHead.x < 0 ||
        nextHead.x >= GRID_SIZE ||
        nextHead.y < 0 ||
        nextHead.y >= GRID_SIZE
      ) {
        setStatus('over');
        return;
      }

      const food = foodRef.current;
      const ateFood = nextHead.x === food.x && nextHead.y === food.y;
      const bodyToCheck = ateFood ? snake : snake.slice(0, -1);

      if (bodyToCheck.some((seg) => seg.x === nextHead.x && seg.y === nextHead.y)) {
        setStatus('over');
        return;
      }

      const updated = [nextHead, ...(ateFood ? snake : snake.slice(0, -1))];
      snakeRef.current = updated;

      if (ateFood) {
        foodRef.current = spawnFood(updated);
        setScore((prev) => {
          const nextScore = prev + 10;
          setBestScore((prevBest) => {
            if (nextScore > prevBest) {
              saveBestScore(nextScore);
              return nextScore;
            }
            return prevBest;
          });
          return nextScore;
        });
      }

      drawBoard();
    }, TICK_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [status, drawBoard]);

  // Keyboard controls (Arrows + WASD + Space)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key;
      if (key === 'ArrowUp' || key === 'w' || key === 'W') {
        event.preventDefault();
        queueDirection('UP');
      } else if (key === 'ArrowDown' || key === 's' || key === 'S') {
        event.preventDefault();
        queueDirection('DOWN');
      } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        event.preventDefault();
        queueDirection('LEFT');
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        event.preventDefault();
        queueDirection('RIGHT');
      } else if (key === ' ' && (status === 'playing' || status === 'paused')) {
        event.preventDefault();
        setStatus((prev) => (prev === 'playing' ? 'paused' : 'playing'));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [queueDirection, status]);

  return (
    <div className="ds-panel stack-sm" aria-label="404 mini yılan oyunu">
      <div className="cluster-between">
        <div className="stack-xs" style={{ gap: '2px' }}>
          <span className="ds-course-code">GİZLİ MOLA · SNAKE</span>
          <span className="text-xs text-muted">
            Yön tuşları veya WASD ile oyna
          </span>
        </div>
        <div className="cluster-sm">
          <Badge tone="neutral">
            <span className="tabular-nums">Skor: {score}</span>
          </Badge>
          <Badge tone="neutral" icon={<IconTrophy size={13} />}>
            <span className="tabular-nums">En iyi: {bestScore}</span>
          </Badge>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-3)',
        }}
      >
        <div
          style={{
            position: 'relative',
            borderRadius: 'var(--radius-card)',
            border: '1px solid var(--border-strong)',
            overflow: 'hidden',
            lineHeight: 0,
          }}
        >
          <canvas
            ref={canvasRef}
            width={CANVAS_PX}
            height={CANVAS_PX}
            aria-label={`Yılan oyunu tahtası, skor ${score}`}
            style={{
              display: 'block',
              width: 'min(100%, 288px)',
              height: 'auto',
              aspectRatio: '1',
            }}
          />
          {status === 'over' ? (
            <div
              role="status"
              style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 'var(--space-2)',
                backgroundColor: 'var(--surface-glass, var(--surface))',
                textAlign: 'center',
                padding: 'var(--space-4)',
              }}
            >
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-lg)' }}>
                Oyun Bitti · {score} puan
              </strong>
              <Button
                variant="primary"
                size="sm"
                leftIcon={<IconRotateCw size={14} />}
                onClick={() => resetGame(true)}
              >
                Tekrar Oyna
              </Button>
            </div>
          ) : null}
        </div>

        <div className="cluster-sm">
          {status === 'playing' ? (
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<IconPause size={14} />}
              onClick={() => setStatus('paused')}
            >
              Duraklat
            </Button>
          ) : (
            <Button
              variant="primary"
              size="sm"
              leftIcon={<IconPlay size={14} />}
              onClick={() => {
                if (status === 'over' || status === 'idle') {
                  resetGame(true);
                } else {
                  setStatus('playing');
                }
              }}
            >
              {status === 'paused' ? 'Devam Et' : 'Oyunu Başlat'}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<IconRotateCw size={14} />}
            onClick={() => resetGame(false)}
          >
            Sıfırla
          </Button>
        </div>

        {/* Touch-friendly D-pad for mobile & mouse */}
        <div
          aria-label="Yön kontrolleri"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 2.5rem)',
            gap: '4px',
          }}
        >
          <span />
          <Button
            variant="secondary"
            size="sm"
            aria-label="Yukarı"
            onClick={() => queueDirection('UP')}
          >
            ↑
          </Button>
          <span />
          <Button
            variant="secondary"
            size="sm"
            aria-label="Sola"
            onClick={() => queueDirection('LEFT')}
          >
            ←
          </Button>
          <Button
            variant="secondary"
            size="sm"
            aria-label="Aşağı"
            onClick={() => queueDirection('DOWN')}
          >
            ↓
          </Button>
          <Button
            variant="secondary"
            size="sm"
            aria-label="Sağa"
            onClick={() => queueDirection('RIGHT')}
          >
            →
          </Button>
        </div>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { preferences } = useStorage();
  const [showSnake, setShowSnake] = useState(true);

  usePageSeo(location.pathname || '/404');

  return (
    <article
      className="stack-lg ds-panel-enter"
      style={{ maxWidth: '58rem', marginInline: 'auto', paddingBlock: 'var(--space-6)' }}
    >
      <div className="ds-bento-hero" style={{ alignItems: 'start' }}>
        <Card variant="elevated" padding="lg" className="stack">
          <div className="cluster-between">
            <Badge tone="neutral" icon={<IconCompass size={14} />}>
              Hata 404
            </Badge>
            <span className="ds-course-code">
              dershane.bozkiredu.org{location.pathname}
            </span>
          </div>

          <div className="stack-xs">
            <h1>
              <span className="ds-brand-light">Bu sayfa </span>
              <span className="ds-brand-emphasis">bulunamadı</span>
            </h1>
            <p className="text-sm text-muted prose">
              İstediğin adres taşınmış ya da hiç oluşturulmamış olabilir. Kampüse dönüp
              derslerine kaldığın yerden devam edebilir, istersen kısa bir mola verip
              yandaki yılan oyununu deneyebilirsin.
            </p>
          </div>

          <div className="cluster-sm">
            <Link to="/" className="ds-btn ds-btn--primary">
              <span className="ds-btn-icon" aria-hidden="true">
                <IconHome size={16} />
              </span>
              <span>{preferences.profile.onboarded ? 'Kampüse Dön' : 'Ana Sayfaya Dön'}</span>
            </Link>
            <Link
              to={`/sinif/${preferences.selectedGrade}`}
              className="ds-btn ds-btn--secondary"
            >
              <span className="ds-btn-icon" aria-hidden="true">
                <IconBook size={16} />
              </span>
              <span>{preferences.selectedGrade}. Sınıf Dersleri</span>
            </Link>
            <Button
              variant="ghost"
              leftIcon={<IconArrowLeft size={16} />}
              onClick={() => navigate(-1)}
            >
              Geri Git
            </Button>
          </div>

          <div
            className="cluster-between text-xs text-muted"
            style={{
              paddingBlockStart: 'var(--space-3)',
              borderBlockStart: '1px solid var(--border)',
            }}
          >
            <span>Kısa bir mola oyunu</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSnake((prev) => !prev)}
            >
              {showSnake ? 'Oyunu gizle' : 'Yılan oyununu aç'}
            </Button>
          </div>
        </Card>

        {showSnake ? <SnakeEasterEgg themeId={preferences.themeId} /> : null}
      </div>
    </article>
  );
}

export default NotFoundPage;
