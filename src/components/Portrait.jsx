import portrait from '../assets/profile-retouched.png'

export default function Portrait({ alt, variant = 'home' }) {
  return <img className={`portrait portrait--${variant}`} src={portrait} alt={alt} width="579" height="761" decoding="async" />
}
