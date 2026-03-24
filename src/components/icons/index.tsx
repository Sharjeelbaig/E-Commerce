// Icon exports with custom wrapper
// Import from react-icons/ri for better tree-shaking
import { GiBaseballBat } from 'react-icons/gi'

import {
  RiHomeFill,
  RiUserFill,
  RiSettingsFill,
  RiSearchFill,
  RiMenuFill,
  RiCloseFill,
  RiArrowDownSFill,
  RiArrowUpSFill,
  RiArrowLeftSFill,
  RiArrowRightSFill,
  RiArrowLeftFill,
  RiArrowRightFill,
  RiAddFill,
  RiSubtractFill,
  RiEditFill,
  RiDeleteBinFill,
  RiSaveFill,
  RiDownloadFill,
  RiUploadFill,
  RiEyeFill,
  RiEyeOffFill,
  RiHeartFill,
  RiStarFill,
  RiShareFill,
  RiFileCopyFill,
  RiCheckFill,
  RiErrorWarningFill,
  RiAlarmWarningFill,
  RiInformationFill,
  RiQuestionFill,
  RiMailFill,
  RiPhoneFill,
  RiMapPinFill,
  RiCalendarFill,
  RiTimeFill,
  RiNotificationFill,
  RiLockFill,
  RiLockUnlockFill,
  RiShieldCheckFill,
  RiKeyFill,
  RiDatabaseFill,
  RiServerFill,
  RiGlobalFill,
  RiWifiFill,
  RiBluetoothFill,
  RiBatteryFill,
  RiVolumeMuteFill,
  RiVolumeOffVibrateFill,
  RiPlayFill,
  RiPauseFill,
  RiStopFill,
  RiSkipBackFill,
  RiSkipForwardFill,
  RiRepeatFill,
  RiShuffleFill,
  RiPaletteFill,
  RiCodeFill,
  RiFlashlightFill, // Using flashlight as Zap alternative
  RiGroupFill,
  RiFocus3Fill, // Using focus as Target alternative
  RiAwardFill,
  RiLightbulbFill,
  RiRefreshFill,
  RiShoppingBagFill,
  RiBankCardFill,
  RiCheckboxCircleFill,
  RiLogoutBoxRFill
} from 'react-icons/ri'

// Export with semantic names
export const Home = RiHomeFill
export const User = RiUserFill
export const Settings = RiSettingsFill
export const Search = RiSearchFill
export const Menu = RiMenuFill
export const X = RiCloseFill
export const ChevronDown = RiArrowDownSFill
export const ChevronUp = RiArrowUpSFill
export const ChevronLeft = RiArrowLeftSFill
export const ChevronRight = RiArrowRightSFill
export const ArrowLeft = RiArrowLeftFill
export const ArrowRight = RiArrowRightFill
export const Plus = RiAddFill
export const Minus = RiSubtractFill
export const Edit = RiEditFill
export const Trash2 = RiDeleteBinFill
export const Save = RiSaveFill
export const Download = RiDownloadFill
export const Upload = RiUploadFill
export const Eye = RiEyeFill
export const EyeOff = RiEyeOffFill
export const Heart = RiHeartFill
export const Star = RiStarFill
export const Share = RiShareFill
export const Copy = RiFileCopyFill
export const Check = RiCheckFill
export const AlertCircle = RiErrorWarningFill
export const AlertTriangle = RiAlarmWarningFill
export const Info = RiInformationFill
export const HelpCircle = RiQuestionFill
export const Mail = RiMailFill
export const Phone = RiPhoneFill
export const MapPin = RiMapPinFill
export const Calendar = RiCalendarFill
export const Clock = RiTimeFill
export const Bell = RiNotificationFill
export const Lock = RiLockFill
export const Unlock = RiLockUnlockFill
export const Shield = RiShieldCheckFill
export const Key = RiKeyFill
export const Database = RiDatabaseFill
export const Server = RiServerFill
export const Globe = RiGlobalFill
export const Wifi = RiWifiFill
export const Bluetooth = RiBluetoothFill
export const Battery = RiBatteryFill
export const Volume2 = RiVolumeMuteFill
export const VolumeX = RiVolumeOffVibrateFill
export const Play = RiPlayFill
export const Pause = RiPauseFill
export const Square = RiStopFill
export const SkipBack = RiSkipBackFill
export const SkipForward = RiSkipForwardFill
export const Repeat = RiRepeatFill
export const Shuffle = RiShuffleFill
export const Palette = RiPaletteFill
export const Code = RiCodeFill
export const Zap = RiFlashlightFill
export const Users = RiGroupFill
export const Target = RiFocus3Fill
export const Award = RiAwardFill
export const Lightbulb = RiLightbulbFill
export const RefreshCw = RiRefreshFill
export const ShoppingBag = RiShoppingBagFill
export const BaseballBat = GiBaseballBat
export const CreditCard = RiBankCardFill
export const CheckCircle = RiCheckboxCircleFill
export const LogOut = RiLogoutBoxRFill

// Custom icon wrapper for consistent styling
import { clsx } from 'clsx'

interface IconProps {
  className?: string
  variant?: 'default' | 'muted' | 'primary' | 'success' | 'warning' | 'error'
}

export function withIconVariant(IconComponent: React.ComponentType<any>) {
  return function StyledIcon({
    className,
    variant = 'default',
    ...props
  }: IconProps & any) {
    const variants: Record<string, string> = {
      default: 'text-gray-600',
      muted: 'text-gray-400',
      primary: 'text-primary-600',
      success: 'text-green-600',
      warning: 'text-yellow-600',
      error: 'text-red-600',
    }

    return (
      <IconComponent
        className={clsx(variants[variant], className)}
        {...props}
      />
    )
  }
}
