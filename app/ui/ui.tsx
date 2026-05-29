import Nav from './Nav';
import Footer from './Footer';
import Icon from './Icon.tsx';
import Link from 'next/link';
import Image from 'next/image';
import Button from './Button';
import BackgroundImage from './BackgroundImage';
import Section from './Section';
import Header from './Header';
import SwitchoutMenu from './SwitchoutMenu';
import Card from './Card';

export { Nav };
export { Footer };
export { Icon };
export { Link };
export { Image };
export { Button };
export { BackgroundImage };
export { Section };
export { Header };
export { SwitchoutMenu };
export { Card };

const Style = {};
Style.Sizing = `h-[90dvh] w-screen flex flex-col justify-center`;
Style.H1 = `flex flex-col px-4 text-[3rem] text-[var(--text)]`;
Style.H2 = `flex flex-col px-4 text-[1.75rem] text-[var(--text)]`;
Style.P = `mt-1 text-[1.25rem] mx-4 text-[var(--text)]`;
Style.Main = `h-[100dvh] font-sans flex min-h-screen flex-col`;
Style.Section = `flex flex-col h-[80dvh]`;

Style.Svg = `z-2 size-[60px] hover:fill-[var(--primary-hover)]`;
Style.Path = `z-2 fill-[var(--primary)] hover:fill-[var(--primary-hover)]`;

export {Style};
