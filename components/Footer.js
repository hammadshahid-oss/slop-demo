const columns = [
  {
    heading: "Product",
    items: ["Web Apps", "Mobile Apps", "AI & Automation", "Product Design"],
  },
  {
    heading: "Company",
    items: ["About", "Work", "Careers", "Blog"],
  },
  {
    heading: "Connect",
    items: ["Twitter / X", "LinkedIn", "GitHub", "Dribbble"],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-violet/10 py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-violet to-pink text-base font-black text-white shadow-lg">
                N
              </span>
              <span className="text-lg font-extrabold tracking-tight">
                Nova Labs
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted">
              The all-in-one product studio helping ambitious teams build
              software they love. Made with 💜 worldwide.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.heading}>
              <h4 className="text-sm font-extrabold">{col.heading}</h4>
              <ul className="mt-4 space-y-3">
                {col.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted transition hover:text-violet"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-violet/10 pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            © 2026 Nova Labs, Inc. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted">
            <a href="#" className="hover:text-violet">
              Privacy
            </a>
            <a href="#" className="hover:text-violet">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
