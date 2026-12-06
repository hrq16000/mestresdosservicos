import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import FacilitiesInlineLinks from "./FacilitiesInlineLinks";
import { prefetchRoute } from "@/lib/routePrefetch";
vi.mock("@/lib/routePrefetch", () => ({ prefetchRoute: vi.fn() }));
vi.mock("@/lib/router-compat", () => ({ Link: ({ to, ...props }: { to: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => <a href={to} {...props} /> }));
describe("links contextuais de facilities", () => {
  it("preserva o título contextual, nome acessível estável e interações de prefetch", () => {
    render(<FacilitiesInlineLinks title="Elétrica também em bairros, cidades e Facilities" links={[{ to: "/curitiba", label: "Curitiba" }]} />);
    expect(screen.getByRole("navigation", { name: /Atendimentos relacionados: Elétrica/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Elétrica também/ })).toBeInTheDocument();
    const link = screen.getByRole("link", { name: "Curitiba" });
    expect(link).toHaveAttribute("href", "/curitiba");
    expect(link.className).toContain("min-h-[44px]");
    fireEvent.mouseEnter(link); fireEvent.focus(link); fireEvent.touchStart(link);
    expect(prefetchRoute).toHaveBeenCalledTimes(3);
  });
});
