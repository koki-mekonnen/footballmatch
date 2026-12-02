interface Props{
    label: string;
    price: number;
    selected: boolean;
    onToggle: ()=> void;
}

export default function OddsButton({label, price,selected,onToggle}: Props){
    return (
      <button
        className={selected ? "odds is-selected" : "odds"}
        aria-pressed={selected}
        onClick={onToggle}
      >
        <span className="odds__label">{label}</span>
        <span className="odds__price">{price.toFixed(2)}</span>
      </button>
    );
}