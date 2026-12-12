import Logo from "@/components/Logo";
import { ArrowUpRight, Menu } from "lucide-react";

export default function SiteHeader() {
  return <header className="site-header"><div className="container nav-wrap">
    <Logo />
    <nav className="main-nav">
      <a href="#about">About</a><a href="#facilities">Facilities</a><a href="#plans">Membership</a><a href="#trainers">Trainers</a><a href="#contact">Contact</a>
    </nav>
    <div className="nav-actions"><a className="text-link" href="/member">Member Login</a><a className="button button-red button-small" href="#plans">Join Now <ArrowUpRight size={15}/></a></div>
    <button className="mobile-menu" aria-label="Open navigation"><Menu/></button>
  </div></header>;
}
