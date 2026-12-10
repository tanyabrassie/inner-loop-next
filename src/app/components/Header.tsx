import Link from 'next/link';
import { Logo } from './Logo/Logo';
import { JazzyText } from './Typography';
import { EmailLink } from './EmailLink';
import headerStyles from './header.module.css';
import typographyStyles from './typography.module.css';

const Header = () => {
  return (
    <nav className={headerStyles.headerContainer}>
      <div className={headerStyles.links}>
        <Link className={typographyStyles.link} href='/'>
          <JazzyText text='Home' />
        </Link>
        <Link className={typographyStyles.link} href='/about'>
          <JazzyText text='About' />
        </Link>
        <a
          className={typographyStyles.link}
          href='https://store.innerloop.press/'
        >
          <JazzyText text='Store' />
        </a>

        <Link className={typographyStyles.link} href='/printing'>
          <JazzyText text='Printing' />
        </Link>
        <a
          className={typographyStyles.link}
          href='https://instagram.com/innerloop.press'
        >
          <JazzyText text='Insta' />
        </a>
      </div>
      <Logo />
      <div className={headerStyles.aboutContainer}>
        <div>
          <p className={headerStyles.aboutText}>
            <i>Information as art!</i>
            <br></br>
            A small-batch <br />
            Risograph printing press
            <br /> <strong>Philadelphia, PA</strong>
          </p>
          <div className={headerStyles.sayHi}>
            <i>Contact:</i> <br />
            <EmailLink />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
