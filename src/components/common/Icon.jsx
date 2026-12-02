// Icon set: react-icons (Lucide + Tabler, both stroke-based), used with <Icon name="..." />.
import {
  LuWrench, LuScanLine, LuDroplet, LuDisc3, LuSettings, LuBatteryCharging,
  LuSnowflake, LuSparkles, LuCircleCheck, LuPhone, LuMapPin, LuMail, LuClock,
  LuUser, LuTag, LuShieldCheck, LuCalendar, LuKeyRound, LuTarget, LuEye, LuLeaf,
  LuArrowRight, LuMenu, LuPlus, LuMinus,
} from 'react-icons/lu'
import { TbEngine, TbCarCrane } from 'react-icons/tb'

const ICONS = {
  wrench: LuWrench,
  scan: LuScanLine,
  engine: TbEngine,
  oil: LuDroplet,
  tire: LuDisc3,
  gear: LuSettings,
  batt: LuBatteryCharging,
  snow: LuSnowflake,
  sparkle: LuSparkles,
  tow: TbCarCrane,
  check: LuCircleCheck,
  phone: LuPhone,
  pin: LuMapPin,
  mail: LuMail,
  clock: LuClock,
  user: LuUser,
  tag: LuTag,
  shield: LuShieldCheck,
  cal: LuCalendar,
  key: LuKeyRound,
  target: LuTarget,
  eye: LuEye,
  leaf: LuLeaf,
  arrow: LuArrowRight,
  menu: LuMenu,
  plus: LuPlus,
  minus: LuMinus,
}

export function Icon({ name, className = '', ...rest }) {
  const Cmp = ICONS[name]
  if (!Cmp) return null
  return <Cmp className={`ic ${className}`} aria-hidden="true" {...rest} />
}
