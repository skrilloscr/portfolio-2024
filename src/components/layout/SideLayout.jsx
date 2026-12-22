import TopBar from './TopBar';
import Footer from './Footer';

/** Page frame for the two sides: theme, top bar, content, footer. */
export default function SideLayout({ side, sections, search, children }) {
  return (
    <div data-theme={side} className="side">
      <a href="#main" className="skip-link">Skip to content</a>
      <TopBar side={side} sections={sections} search={search} />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
