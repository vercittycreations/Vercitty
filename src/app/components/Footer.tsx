import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ease } from './ui';

export const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/vercitty-creations-052754381/' },
  { name: 'Instagram', href: 'https://www.instagram.com/vercittycreations' },
  { name: 'GitHub', href: 'https://github.com/vercittycreations' },
];

const navigation = [
  ['Home', '/'],
  ['Work', '/work'],
  ['Services', '/#services'],
  ['About', '/#about'],
  ['Contact', '/#contact'],
];

const services = ['Website Development', 'Custom Software Development', 'UI/UX Design', 'Graphic Design', 'Video Editing'];

const legal = [
  ['Privacy Policy', '/privacy'],
  ['Terms of Service', '/terms'],
  ['Cookie Policy', '/cookies'],
  ['Disclaimer', '/disclaimer'],
];

const linkClass = 'inline-flex min-h-11 items-center sm:min-h-9';

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-2 text-xl italic text-[#b5b3ab]">{title}</h2>
      <ul>{children}</ul>
    </div>
  );
}

function Internal({ to, children }: { to: string; children: ReactNode }) {
  return (
    <li>
      <Link to={to} className={linkClass}>
        <span className="underline-grow">{children}</span>
      </Link>
    </li>
  );
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        <span className="underline-grow">{children}</span>
      </a>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper [&_:focus-visible]:outline-paper">
      <div className="shell pt-14 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-3 lg:grid-cols-5">
          <Group title="Navigation">
            {navigation.map(([label, to]) => (
              <Internal key={label} to={to}>
                {label}
              </Internal>
            ))}
          </Group>
          <Group title="Services">
            {services.map((service) => (
              <Internal key={service} to="/#services">
                {service}
              </Internal>
            ))}
          </Group>
          <Group title="Legal">
            {legal.map(([label, to]) => (
              <Internal key={label} to={to}>
                {label}
              </Internal>
            ))}
          </Group>
          <Group title="Team">
            <External href="https://hq.vercittycreations.in">Employee Portal</External>
          </Group>
          <div className="col-span-2 md:col-span-1">
            <Group title="Connect">
              {socials.map(({ name, href }) => (
                <External key={name} href={href}>
                  {name}
                </External>
              ))}
              <li>
                <a href="mailto:vercittycreations@gmail.com" className={linkClass}>
                  <span className="underline-grow break-all">vercittycreations@gmail.com</span>
                </a>
              </li>
            </Group>
          </div>
        </div>
      </div>

      <motion.div initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.2 }} className="shell flex flex-col items-center py-12 lg:py-16">
        <motion.div variants={{ hidden: { clipPath: 'inset(0% 100% 0% 0%)' }, shown: { clipPath: 'inset(0% 0% 0% 0%)' } }} transition={{ duration: 1.6, ease }}>
          <img
            src="/images/branding/wordmark-dark.webp"
            srcSet="/images/branding/wordmark-dark.webp 640w, /images/branding/wordmark-dark-1600.webp 1600w"
            sizes="(min-width: 1024px) 42vw, (min-width: 640px) 72vw, 86vw"
            width={1600}
            height={548}
            alt="Vercitty Creations"
            loading="lazy"
            decoding="async"
            className="h-auto w-[86vw] sm:w-[72vw] lg:w-[42vw] lg:max-w-[46rem]"
          />
        </motion.div>
        <p className="mt-8 text-center text-sm text-[#a6a59f] lg:mt-10">© {new Date().getFullYear()} Vercitty Creations. All rights reserved.</p>
      </motion.div>
    </footer>
  );
}
