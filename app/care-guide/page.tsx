import type { Metadata } from "next";
import { HelpPage } from "@/components/HelpPage";

export const metadata: Metadata = { title: "Silk care guide", description: "How to clean, fold and store a Kanjivaram silk saree." };

export default function Page() {
  return (
    <HelpPage path="/care-guide" eyebrow="Care" title={<>Caring for <span className="grad">your silk.</span></>} intro="A Kanjivaram is woven to outlive its first wearer. A little care keeps it that way.">
      <div className="prose">
        <h2>Cleaning</h2>
        <ul>
          <li>Dry clean only, and only when it needs it. Silk doesn’t need cleaning after every wear.</li>
          <li>For a small spot, dab gently with a clean damp cloth. Never rub, and never use bleach or stain removers.</li>
          <li>Keep perfume, deodorant and hairspray off the silk and zari. Put them on before you drape.</li>
        </ul>
        <h2>Ironing</h2>
        <ul>
          <li>Use a warm iron on the reverse side, with a cotton cloth between the iron and the silk.</li>
          <li>Never press the zari directly, and don’t spray water on silk: it leaves marks.</li>
        </ul>
        <h2>Folding and storing</h2>
        <ul>
          <li>Wrap each saree in soft muslin or cotton, never plastic. Silk needs to breathe.</li>
          <li>Refold every three months along different lines, so the zari doesn’t crack at the folds.</li>
          <li>Air it in the shade for an hour twice a year. Direct sun fades silk.</li>
          <li>Store sarees flat, with the heaviest at the bottom, in a dry cupboard. A few neem leaves or cloves keep insects away; avoid naphthalene, which can stain.</li>
        </ul>
        <h2>Zari</h2>
        <p>Real zari softens to an antique gold with time. If it has dulled, a dry cleaner who specialises in silk can polish it. Don’t try to clean zari at home.</p>
      </div>
    </HelpPage>
  );
}
