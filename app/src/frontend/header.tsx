import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

import './header.css';

import { Logo } from './components/logo';
import { WithSeparator } from './components/with-separator';
import { useAuth } from './auth-context';

import { ccConfig as config } from '../cc-config-values';

interface MenuLink {
    to: string;
    text: string;
    external?: boolean;
    disabled?: boolean;
    note?: string;
}


function getCurrentMenuLinks(username: string | undefined): MenuLink[][] {
    return [
        [
            ...(
                username != undefined ?
                    [
                        {
                            to: "/my-account.html",
                            text: `Account (${username})`
                        }
                    ] :
                    [
                        {
                            to: "/login.html",
                            text: "Anmelden"
                        },
                        {
                            to: "/sign-up.html",
                            text: "Registrieren"
                        }
                    ]
            )
        ],
        [
            {
                to: "/view/categories",
                text: "Karte anzeigen"
            },
            {
                to: "/edit/categories",
                text: "Karte bearbeiten"
            },

        ],
        [

            {
                to: "https://colouring.dresden.ioer.info",
                text: "Projektwebseite ",
                disabled: false,
                external: true
            },
            {
                to: "/data-extracts.html",
                text: "Download der Daten"
            },

            {
                to: config.githubURL,
                text: "Programmcode öffnen",
                external: true
            },

/*             {
                to: "/showcase.html",
                text: "Case Study Showcase",
                disabled: true,
            }, */
        ],
        [
/*             {
                to: "https://pages.colouring.london",
                text: "About",
                external: true
            },
            {
                to: config.manualURL,
                text: "About the Colouring " + config.cityName + " Project",
                external: true
            },
            {
                to: "https://github.com/colouring-cities/manual/wiki/M3.1-News",
                text: "Colouring Cities development news",
                external: true
            },
            {
                to: "https://github.com/colouring-cities/manual/wiki/How‐to‐use-Platform-Guides",
                text: "How to Use",
                external: true
            },
            {
                to: "https://github.com/colouring-cities/manual/wiki/E1.--DATA",
                text: "Data Categories",
                external: true
            },
            {
                to: "https://github.com/colouring-cities/manual/wiki/M3.2-Colouring-Britain:-Who's-Involved%3F",
                text: "Who's Involved?",
                external: true
            }, */
/*             {
                to: "https://pages.colouring.london/data-ethics",
                text: "Datenethik",
                external: true
            }, */
            {
                to: "https://colouringcities.org/",
                text: "Colouring Cities Research Programme (CCRP)",
                external: true
            },
            {
                to: "https://github.com/colouring-cities/manual/wiki",
                text: "Manual / Wiki des CCRP",
                external: true
            },
        ],
/*         [
            {
                to: "/leaderboard.html",
                text: "Top Contributors"
            },
            {
                to: config.githubURL+"/discussions",
                text: "Discussion Forum (GitHub)",
                external: true
            },
        ], */
        [
            {
                to: "/privacy-policy.html",
                text: "Datenschutz & Sicherheit"
            },
            {
                to: "/contributor-agreement.html",
                text: "Vereinbarung zur Mitwirkung"
            },
            {
                to: "/code-of-conduct.html",
                text: "Verhaltenskodex für Mitwirkende"
            },
            {
                to: "/data-accuracy.html",
                text: "Haftungsausschluss"
            },
/*             {
                to: "/ordnance-survey-uprn.html",
                text: "Ordnance Survey terms of UPRN usage"
            }, */
        ],
        [
            {
                to: "/contact.html",
                text: "Kontakt"
            },
            {
                to: "https://ioer.de/impressum",
                text: "Impressum",
                external: true
            },
            {
                to: "/declaration-on-accessibility.html",
                text: "Barrierefreiheit",
                external: true
            },
        ],
    ];
}

const Menu: React.FC<{ onNavigate: () => void }> = ({ onNavigate }) => {
    const { user } = useAuth();

    const menuLinkSections = getCurrentMenuLinks(user?.username);
    return (
        <WithSeparator separator={<hr />}>
            {menuLinkSections.map((section, idx) =>
                <ul key={`menu-section-${idx}`} className="navbar-nav flex-container">
                    {section.map(item => (
                        <li className='nav-item' key={`${item.to}-${item.text}`}>
                            {
                                item.disabled ?
                                    <LinkStub note={item.note}>{item.text}</LinkStub> :
                                    item.external ?
                                        <ExternalNavLink to={item.to}>{item.text}</ExternalNavLink> :
                                        <InternalNavLink to={item.to} onClick={onNavigate}>{item.text}</InternalNavLink>
                            }
                        </li>
                    ))}
                </ul>
            )}
        </WithSeparator>
    );
};

const InternalNavLink: React.FC<{to: string; onClick: () => void; children?: React.ReactNode}> = ({ to, onClick, children}) => (
    <NavLink className="nav-link" to={to} onClick={onClick}>
        {children}
    </NavLink>
);

const ExternalNavLink: React.FC<{to: string; children?: React.ReactNode}> = ({ to, children }) => (
    <a className="nav-link" href={to} target="_blank">
        {children}
    </a>
);

const LinkStub: React.FC<{note: string; children?: React.ReactNode}> = ({note, children}) => (
    <a className="nav-link disabled">
        {children}
        <span className="link-note">{note}</span>
    </a>
);

export const Header: React.FC<{
    animateLogo: boolean;
}> = ({ animateLogo }) => {
    const [collapseMenu, setCollapseMenu] = useState(true);

    const toggleCollapse = () => setCollapseMenu(!collapseMenu);
    const handleNavigate = () => setCollapseMenu(true);

    return (
    <header className="main-header navbar navbar-light">
        <div className="nav-header">
            <NavLink to="/">
                <Logo variant={animateLogo ? 'animated' : 'default'}/>
            </NavLink>
            <button className="navbar-toggler" type="button"
                onClick={toggleCollapse} aria-expanded={!collapseMenu} aria-label="Toggle navigation">
                Menü&nbsp;
                {
                    collapseMenu ?
                        <span className="navbar-toggler-icon"></span>
                        : <span className="close">&times;</span>
                }
            </button>
        </div>
        <nav className={collapseMenu ? 'collapse navbar-collapse' : 'navbar-collapse'}>
            <Menu onNavigate={handleNavigate}></Menu>
        </nav>
    </header>
    );
}
