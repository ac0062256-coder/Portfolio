import profilePhoto from '../assets/profile-photo.jpg'
import { profile } from '../data/portfolio'

export default function ProfileImage({
  className = '',
  decorative = false,
  priority = false,
}) {
  return (
    <img
      src={profilePhoto}
      alt={decorative ? '' : `${profile.name} professional profile photo`}
      className={`profile-image ${className}`.trim()}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
    />
  )
}
