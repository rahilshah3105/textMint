import React from 'react'
import { MintMenu } from '../mint-ui'
// import PropTypes from 'prop-types'
// import { CgDarkMode } from "react-icons/cg";

const THEMES = [
    { label: 'Blue', tone: 'primary', swatch: 'bg-primary' },
    { label: 'Red', tone: 'danger', swatch: 'bg-danger' },
    { label: 'Blue (alt)', tone: 'primary', swatch: 'bg-primary' },
    { label: 'Blue Accent', tone: 'warning', swatch: 'bg-primary' },
    { label: 'Grey', tone: 'secondary', swatch: 'bg-secondary' },
    { label: 'Aqua', tone: 'info', swatch: 'bg-info' },
    { label: 'Black', tone: 'dark', swatch: 'bg-dark' },
    { label: 'White', tone: 'light', swatch: 'bg-light text-dark' },
];

export default function Navbar_Without_props({title, mode, toggleMode}) {

    return (
        <>
            <nav className={`navbar navbar-expand-lg navbar-${mode} bg-${mode}`} style={{ color: mode === 'dark' ? 'white' : 'black', backgroundColor: mode === 'dark' ? 'black' : 'white', position: 'sticky', top: '0', zIndex: '10' }}>
                <div className="container-fluid">
                    <a className="navbar-brand" href="/" style={{ color: mode === 'dark' ? 'white' : 'black' }}>{title}</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="/" style={{ color: mode === 'dark' ? 'white' : 'black' }}>Home</a>
                            </li>
                            <li className="nav-item">
                                <MintMenu
                                    label="Themes"
                                    ariaLabel="Choose a theme"
                                    align="left"
                                    className="navbar-theme-menu"
                                    items={THEMES.map((theme) => ({
                                        label: theme.label,
                                        icon: (
                                            <span
                                                className={`${theme.swatch} rounded d-inline-block`}
                                                style={{ width: 20, height: 20 }}
                                                aria-hidden="true"
                                            />
                                        ),
                                        onClick: () => toggleMode(theme.tone),
                                    }))}
                                />
                            </li>
                            {/* <li className="nav-item">
                                <a className="nav-link" href="/" style={{ color: mode === 'dark' ? 'white' : 'black' }}>{aboutText}</a>
                            </li> */}
                        </ul>

                        <form className="d-flex mx-4 w-25" role="search">
                            <input className="form-control me-3" id='search' name='search' type="search" placeholder="Search Here..." aria-label="Search" style={{ backgroundColor: mode === 'dark' ? 'black' : 'white', color: mode === 'dark' ? 'white' : 'black' }} />
                            <button className="btn btn-outline-primary" type="submit" style={{ backgroundColor: mode === 'dark' ? 'black' : 'white', color: mode === 'dark' ? 'white' : 'black' }}>Search</button>
                        </form>

                        {/* <div className={`form-check form-switch text-${mode === 'light' ? 'dark' : 'light'}`}>
                            <input className="form-check-input" onClick={() => { toggleMode(mode === 'light' ? '#042743' : 'light') }} type="checkbox" role="switch" id="flexSwitchCheckDefault" style={{ cursor: 'pointer' }} />
                            <label className="form-check-label text-capitalize" htmlFor="search" style={{ color: mode === 'dark' ? 'white' : 'black' }}>{mode === 'light' ? 'dark' : 'light'} Mode</label>
                        </div> */}

                        <div className="form-check form-switch">
                            <input className="form-check-input" onClick={() => { toggleMode(mode === 'light' ? '#042743' : 'light') }} type="checkbox" id="flexSwitchCheckChecked" defaultChecked />
                            <label className="form-check-label text-capitalize" htmlFor="flexSwitchCheckChecked" style={{ color: mode === 'dark' ? 'light' : 'dark' }}>
                                {mode === 'dark' ? 'dark' : 'light'} Mode
                            </label>
                        </div>

                    </div>
                </div>
            </nav>
        </>
    )
}

// Navbar.prototypes = {
//     title: PropTypes.string.isRequired,
//     aboutText: PropTypes.string
// }

// Navbar.default= {
//     title: 'Set title here',
//     aboutText: 'About TextUtils'
// }