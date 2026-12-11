import { Section, Term } from "./common";
import { SpecFigure } from "./SpecFigure";
import { assuranceFigure, formulaTags, terms } from "@/data/site";

export const GrayPaperCode = () => (
  <Section
    id="code"
    title="Written next to the Gray Paper"
    intro={
      <>
        The <Term href={terms.graypaper}>Gray Paper</Term> defines JAM in mathematics. Jamixir follows it equation by
        equation, and the code says which equation it implements, so anyone can check one against the other.
      </>
    }
  >
    <SpecFigure
      figure={assuranceFigure}
      codeClassName="[&_pre]:text-[12.5px]"
      caption={
        <>
          Equation (11.13): a validator's promise that it holds its piece of the data counts only if its signature
          checks out. The Elixir that checks it carries the equation's number, like {formulaTags} other places in
          Jamixir.
        </>
      }
    />
  </Section>
);
