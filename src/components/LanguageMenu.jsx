export default function LanguageMenu({ language, onChangeLanguage, labels }) {
  return (
    <label className="select-control">
      <span className="sr-only">{labels.languageMenu}</span>
      <select value={language} onChange={(event) => onChangeLanguage(event.target.value)} aria-label={labels.languageMenu}>
        <option value="en">EN</option>
        <option value="pt">PT</option>
      </select>
    </label>
  )
}
