import type { Metadata } from "next";
import { HelpPage } from "@/components/HelpPage";

export const metadata: Metadata = { title: "Size guide", description: "Blouse measurements and saree lengths at NOOLAM." };

const SIZES = [
  [32, 32, 28, 14, 13.5],
  [34, 34, 30, 14.5, 14],
  [36, 36, 32, 15, 14.5],
  [38, 38, 34, 15.5, 15],
  [40, 40, 36, 16, 15],
  [42, 42, 38, 16.5, 15.5],
  [44, 44, 40, 17, 15.5],
];

export default function Page() {
  return (
    <HelpPage path="/size-guide" eyebrow="Fitting" title={<>Size <span className="grad">guide.</span></>} intro="All our sarees are one length. Blouses come in seven sizes with margins for alteration.">
      <div className="prose">
        <h2>Ready-made blouses</h2>
        <p>All measurements are of the body, in inches.</p>
        <table>
          <thead>
            <tr>
              <th>Size</th>
              <th>Bust</th>
              <th>Under-bust</th>
              <th>Shoulder</th>
              <th>Blouse length</th>
            </tr>
          </thead>
          <tbody>
            {SIZES.map(([s, ...m]) => (
              <tr key={s}>
                <td>
                  <b>{s}</b>
                </td>
                {m.map((v, i) => (
                  <td key={i}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <h2>How to measure</h2>
        <ul>
          <li>
            <b>Bust:</b> around the fullest part of the bust, with the tape level across your back.
          </li>
          <li>
            <b>Under-bust:</b> directly under the bust, snug but not tight.
          </li>
          <li>
            <b>Shoulder:</b> from one shoulder point to the other across the back.
          </li>
          <li>
            <b>Blouse length:</b> from the highest point of the shoulder down to where you want the blouse to end.
          </li>
        </ul>
        <p>Between sizes? Choose the larger one. Every blouse has a 1.5 inch margin at the sides so a tailor can take it in.</p>
        <h2>Saree lengths</h2>
        <table>
          <tbody>
            <tr>
              <td>Saree</td>
              <td>5.5 metres (6 yards)</td>
            </tr>
            <tr>
              <td>Blouse piece, where included</td>
              <td>0.8 metres</td>
            </tr>
            <tr>
              <td>Width</td>
              <td>46–48 inches</td>
            </tr>
            <tr>
              <td>Half-saree set</td>
              <td>Skirt free size up to 40 inch waist, dupatta 2.5 metres</td>
            </tr>
          </tbody>
        </table>
      </div>
    </HelpPage>
  );
}
