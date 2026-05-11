// ContentBlocks — renders an article's content[] array of {type, text} blocks.
// Used by both the Vision (ArticleDetailView) and EA/GA (ArticleDetailViewEA)
// article detail views.

import { SFT, SFD } from '../../constants/typography';

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 2H2v10h10V9M8 2h4v4M12 2L6 8" />
    </svg>
  );
}

export default function ContentBlocks({ blocks }) {
  if (!blocks || blocks.length === 0) return null;

  const elements = [];
  let i = 0;
  while (i < blocks.length) {
    const block = blocks[i];
    if (block.type === 'li') {
      const items = [];
      while (i < blocks.length && blocks[i].type === 'li') {
        items.push(blocks[i].text);
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} style={{ margin: '0 0 16px', paddingLeft: 24, listStyleType: 'disc' }}>
          {items.map((text, j) => (
            <li key={j} style={{ fontFamily: SFT, fontSize: 15, color: 'var(--text)', lineHeight: '26px' }}>
              {text}
            </li>
          ))}
        </ul>
      );
    } else {
      switch (block.type) {
        case 'h2':
          elements.push(
            <h2 key={i} style={{ fontFamily: SFD, fontSize: 20, fontWeight: 600, color: 'var(--text)', margin: '28px 0 10px', lineHeight: '28px' }}>
              {block.text}
            </h2>
          );
          break;
        case 'p':
          elements.push(
            <p key={i} style={{ fontFamily: SFT, fontSize: 15, color: 'var(--text)', lineHeight: '26px', margin: '0 0 16px' }}>
              {block.text}
            </p>
          );
          break;
        case 'link':
          elements.push(
            <p key={i} style={{ margin: '0 0 16px' }}>
              <a
                href="#"
                onClick={e => e.preventDefault()}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  fontFamily: SFT, fontSize: 14, color: 'var(--selected-text)',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
                onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}
              >
                <ExternalLinkIcon />
                {block.text}
              </a>
            </p>
          );
          break;
        default:
          break;
      }
      i++;
    }
  }
  return <>{elements}</>;
}
