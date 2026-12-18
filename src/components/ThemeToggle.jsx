export default function ThemeToggle({ isDark, onToggle, labels }) {
  return (
    <label className="select-control">
      <span className="sr-only">{labels.label}</span>
      <select value={isDark ? 'dark' : 'light'} onChange={(event) => { if ((event.target.value === 'dark') !== isDark) onToggle() }} aria-label={labels.label}>
        <option value="light">{labels.light}</option>
        <option value="dark">{labels.dark}</option>
      </select>
    </label>
  )
}
