export default class KatexFormula extends HTMLElement {
    private observer;
    get tex(): string;
    connectedCallback(): void;
    disconnectedCallback(): void;
    private draw;
}
