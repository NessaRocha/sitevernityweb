import type { ContentBlock } from "@/data/content/types";
import { headingId } from "@/data/content/catalog";
import styles from "./ArtigoBody.module.css";

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

export default function ArtigoBody({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className={styles.body}>
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          const id = headingId(block.text);
          return (
            <h2 key={`${id}-${index}`} id={id} className={styles.h2}>
              {block.text}
            </h2>
          );
        }
        if (block.type === "p") {
          return (
            <p key={index} className={styles.p}>
              <RichText text={block.text} />
            </p>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className={styles.list}>
              {block.items.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "ol") {
          return (
            <ol key={index} className={styles.list}>
              {block.items.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ol>
          );
        }
        return (
          <div key={index} className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("-")}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
