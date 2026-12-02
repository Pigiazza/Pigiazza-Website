import { Fragment } from 'react';

/**
 * Splits a title into words that rise out of a mask one after another,
 * as soon as the nearest [data-reveal] around them is shown.
 */
export function SplitWords({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((w, i) => (
          <Fragment key={i}>
            <span className="sw">
              <span style={{ '--w': i } as React.CSSProperties}>{w}</span>
            </span>{' '}
          </Fragment>
        ))}
      </span>
    </>
  );
}
