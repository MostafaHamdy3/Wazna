// Lucide icons (ISC). The ONLY file allowed to import from lucide-react-native (§18, enforced by lint).
// Always import each icon from its own path ('lucide-react-native/icons/<name>'), never the package
// root: the root re-exports ~1,500 icons and Metro would bundle all of them.
import type { LucideIcon } from 'lucide-react-native';
import Activity from 'lucide-react-native/icons/activity';
import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import Beef from 'lucide-react-native/icons/beef';
import Calendar from 'lucide-react-native/icons/calendar';
import ChartLine from 'lucide-react-native/icons/chart-line';
import Check from 'lucide-react-native/icons/check';
import ChevronDown from 'lucide-react-native/icons/chevron-down';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import Clock from 'lucide-react-native/icons/clock';
import Cloud from 'lucide-react-native/icons/cloud';
import Coffee from 'lucide-react-native/icons/coffee';
import Cookie from 'lucide-react-native/icons/cookie';
import Droplet from 'lucide-react-native/icons/droplet';
import Funnel from 'lucide-react-native/icons/funnel';
import Flame from 'lucide-react-native/icons/flame';
import GlassWater from 'lucide-react-native/icons/glass-water';
import Globe from 'lucide-react-native/icons/globe';
import Heart from 'lucide-react-native/icons/heart';
import House from 'lucide-react-native/icons/house';
import Info from 'lucide-react-native/icons/info';
import Mars from 'lucide-react-native/icons/mars';
import Minus from 'lucide-react-native/icons/minus';
import Monitor from 'lucide-react-native/icons/monitor';
import Moon from 'lucide-react-native/icons/moon';
import MoonStar from 'lucide-react-native/icons/moon-star';
import Pencil from 'lucide-react-native/icons/pencil';
import Plus from 'lucide-react-native/icons/plus';
import RefreshCw from 'lucide-react-native/icons/refresh-cw';
import RotateCcw from 'lucide-react-native/icons/rotate-ccw';
import Ruler from 'lucide-react-native/icons/ruler';
import Scale from 'lucide-react-native/icons/scale';
import Search from 'lucide-react-native/icons/search';
import Settings from 'lucide-react-native/icons/settings';
import Soup from 'lucide-react-native/icons/soup';
import Sparkles from 'lucide-react-native/icons/sparkles';
import Sun from 'lucide-react-native/icons/sun';
import Target from 'lucide-react-native/icons/target';
import Trash from 'lucide-react-native/icons/trash';
import TrendingDown from 'lucide-react-native/icons/trending-down';
import TrendingUp from 'lucide-react-native/icons/trending-up';
import TriangleAlert from 'lucide-react-native/icons/triangle-alert';
import User from 'lucide-react-native/icons/user';
import Utensils from 'lucide-react-native/icons/utensils';
import Venus from 'lucide-react-native/icons/venus';
import Wheat from 'lucide-react-native/icons/wheat';
import WifiOff from 'lucide-react-native/icons/wifi-off';
import X from 'lucide-react-native/icons/x';

/** App icon name → Lucide component. App names stay stable even if Lucide renames an icon. */
export const icons = {
  activity: Activity,
  'arrow-left': ArrowLeft,
  beef: Beef,
  calendar: Calendar,
  'chart-line': ChartLine,
  check: Check,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'circle-check': CircleCheck,
  clock: Clock,
  cloud: Cloud,
  coffee: Coffee,
  cookie: Cookie,
  droplet: Droplet,
  filter: Funnel,
  flame: Flame,
  'glass-water': GlassWater,
  globe: Globe,
  heart: Heart,
  'heart-filled': Heart,
  home: House,
  info: Info,
  mars: Mars,
  minus: Minus,
  monitor: Monitor,
  moon: Moon,
  'moon-star': MoonStar,
  pencil: Pencil,
  plus: Plus,
  refresh: RefreshCw,
  'rotate-ccw': RotateCcw,
  ruler: Ruler,
  scale: Scale,
  search: Search,
  settings: Settings,
  soup: Soup,
  sparkles: Sparkles,
  sun: Sun,
  target: Target,
  trash: Trash,
  'trending-down': TrendingDown,
  'trending-up': TrendingUp,
  'triangle-alert': TriangleAlert,
  user: User,
  utensils: Utensils,
  venus: Venus,
  wheat: Wheat,
  'wifi-off': WifiOff,
  x: X,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

/** Icons drawn filled with their color (Lucide has no filled variants; we pass `fill`). */
export const filledIcons: ReadonlySet<IconName> = new Set<IconName>(['heart-filled']);

/** Icons that point in a reading direction and must mirror in RTL (§18). */
export const directionalIcons: ReadonlySet<IconName> = new Set<IconName>([
  'arrow-left',
  'chevron-left',
  'chevron-right',
]);
