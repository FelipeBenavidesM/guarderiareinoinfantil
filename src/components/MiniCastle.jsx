// Versión chica del logo real: torres finas en teal sobre un arcoíris
// chico, con un banderín — para que el logo del header calce con el
// del sitio real en vez de un castillo genérico.
export default function MiniCastle({ size = 26 }) {
  const teal = "#14C2B5";
  return (
    <svg viewBox="0 0 60 46" width={size} height={(size * 46) / 60}>
      <path d="M8 42 A22 22 0 0 1 52 42" fill="none" stroke="#F0705F" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M12.5 42 A17.5 17.5 0 0 1 47.5 42" fill="none" stroke="#FFC145" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M17 42 A13 13 0 0 1 43 42" fill="none" stroke="#22C55E" strokeWidth="3.2" strokeLinecap="round" />
      <polygon points="13,42 16.5,24 20,42" fill={teal} />
      <polygon points="25,42 30,10 35,42" fill={teal} />
      <polygon points="40,42 43.5,26 47,42" fill={teal} />
      <polygon points="30,10 30,3 36,6.5" fill="#EC4899" />
    </svg>
  );
}
