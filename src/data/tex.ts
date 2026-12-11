// The Gray Paper's TeX for the equations on the site, with its macros expanded.
// vite.config.ts renders them with KaTeX at build time: restart the dev server after an edit.
export const tex = {
  parentHash: String.raw`\mathbf{H}_P`,
  assuranceSignature: String.raw`\forall a \in \mathbf{E}_A : a_s \in \bar{\mathbb{V}}_{\kappa\left[a_v\right]_e}\left\langle\mathsf{X}_A \frown \mathcal{H}\left(\mathcal{E}\left(\mathbf{H}_P, a_f\right)\right)\right\rangle`,
  availableContext: String.raw`\mathsf{X}_A \equiv \text{\small\texttt{\$jam\_available}}`,
};

export const displayTex: string[] = [tex.assuranceSignature, tex.availableContext];
