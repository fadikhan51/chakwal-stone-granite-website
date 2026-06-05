import type { Product } from "@/lib/products";

type ProductSpecificationsProps = {
  title: string;
  specifications: Product["detail"]["specifications"];
};

export function ProductSpecifications({ title, specifications }: ProductSpecificationsProps) {
  return (
    <div className="mb-10 w-full border-t border-secondary-fixed-dim pt-8">
      <h2 className="font-label-md text-label-md mb-6 uppercase tracking-wider text-on-surface">
        {title}
      </h2>
      <ul className="flex flex-col">
        {specifications.map((spec) => (
          <li
            key={spec.label}
            className="flex justify-between border-b border-secondary-fixed-dim py-3"
          >
            <span className="text-on-surface-variant">{spec.label}</span>
            <span className="font-bold text-on-surface">{spec.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
