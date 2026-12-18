import { footer, footerColumns } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        {footerColumns.map((column) => (
          <div key={column.id}>
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p>{footer.note}</p>
      </div>
    </footer>
  );
}
