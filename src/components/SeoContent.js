import React from "react";
import styled from "styled-components";
import PropTypes from "prop-types";

const Section = styled.section`
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem 1.6rem 3rem;
  font-size: 1.5rem;
  line-height: 1.65;
  color: #1e293b;

  h1 {
    font-size: 2.2rem;
    margin-bottom: 1rem;
  }

  h2 {
    font-size: 1.8rem;
    margin-top: 2rem;
  }

  h3 {
    font-size: 1.45rem;
    margin-top: 1.4rem;
    margin-bottom: 0.35rem;
  }

  a {
    color: #0b57d0;
  }

  ol,
  ul {
    padding-left: 1.4rem;
    margin: 0.75rem 0 1rem;
  }
`;

function renderInlineContent(content) {
  if (typeof content === "string") {
    return content;
  }
  if (Array.isArray(content)) {
    return content.map((part, idx) => {
      if (typeof part === "string") {
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      }
      if (part?.type === "link" || part?.type === "inlineLink") {
        return (
          <a key={idx} href={part.href}>
            {part.text}
          </a>
        );
      }
      return null;
    });
  }
  if (content?.type === "link" || content?.type === "inlineLink") {
    return <a href={content.href}>{content.text}</a>;
  }
  return null;
}

function SeoContent({ page }) {
  if (!page) return null;

  return (
    <Section id="seo-content" className="seo-prerender">
      <h1>{page.h1}</h1>
      {page.sections?.map((block) => (
        <div key={block.heading || block.paragraphs?.[0]?.slice?.(0, 48) || "intro"}>
          {block.heading ? <h2>{block.heading}</h2> : null}
          {block.paragraphs?.map((p) => (
            <p key={typeof p === "string" ? p.slice(0, 48) : "p"}>
              {renderInlineContent(p)}
            </p>
          ))}
          {block.list ? (
            block.list.type === "ol" ? (
              <ol>
                {block.list.items.map((item) => (
                  <li key={typeof item === "string" ? item.slice(0, 48) : "li"}>
                    {renderInlineContent(item)}
                  </li>
                ))}
              </ol>
            ) : (
              <ul>
                {block.list.items.map((item) => (
                  <li key={typeof item === "string" ? item.slice(0, 48) : "li"}>
                    {renderInlineContent(item)}
                  </li>
                ))}
              </ul>
            )
          ) : null}
          {block.paragraphsAfter ? (
            <p>{renderInlineContent(block.paragraphsAfter)}</p>
          ) : null}
        </div>
      ))}
      {!page.sections &&
        page.paragraphs?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
      {page.faq?.length > 0 && (
        <>
          <h2>Frequently asked questions</h2>
          {page.faq.map((item) => (
            <React.Fragment key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </React.Fragment>
          ))}
        </>
      )}
    </Section>
  );
}

SeoContent.propTypes = {
  page: PropTypes.shape({
    h1: PropTypes.string,
    paragraphs: PropTypes.arrayOf(PropTypes.string),
    sections: PropTypes.arrayOf(PropTypes.object),
    faq: PropTypes.arrayOf(
      PropTypes.shape({
        q: PropTypes.string.isRequired,
        a: PropTypes.string.isRequired,
      }),
    ),
  }),
};

export default SeoContent;