/* Sits to the LEFT of the iSuite chat bubble (56px wide at bottom/right 20px),
   on the same baseline. The chat panel opens above 90px, so this row stays
   clear of it and the button is visible whether the chat is open or closed. */
export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918838114789"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed",
        bottom: "20px",
        right: "88px",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "56px",
        height: "56px",
        borderRadius: "50%",
        backgroundColor: "#25D366",
        boxShadow: "0 6px 24px rgba(0,0,0,0.24)",
      }}
    >
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        fill="white"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.655 4.83 1.797 6.854L2 30l7.348-1.775A13.93 13.93 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.56 11.56 0 01-5.9-1.616l-.422-.252-4.36 1.053 1.084-4.247-.276-.437A11.56 11.56 0 014.4 16C4.4 9.59 9.59 4.4 16 4.4S27.6 9.59 27.6 16 22.41 27.6 16 27.6zm6.34-8.634c-.347-.174-2.055-1.013-2.374-1.129-.318-.116-.55-.174-.781.174-.232.347-.896 1.129-1.099 1.36-.202.232-.405.26-.752.087-.347-.174-1.464-.54-2.788-1.72-1.03-.92-1.726-2.055-1.928-2.402-.202-.347-.022-.535.152-.708.156-.156.347-.405.521-.608.174-.202.232-.347.347-.578.116-.232.058-.434-.029-.608-.087-.174-.781-1.882-1.07-2.577-.282-.676-.568-.585-.781-.595l-.666-.012c-.232 0-.608.087-.926.434-.318.347-1.215 1.187-1.215 2.894s1.244 3.356 1.418 3.588c.174.232 2.448 3.737 5.933 5.24.83.358 1.477.572 1.982.732.832.265 1.59.228 2.188.138.668-.1 2.055-.84 2.345-1.652.29-.812.29-1.508.202-1.652-.086-.145-.318-.232-.666-.406z" />
      </svg>
    </a>
  );
}
