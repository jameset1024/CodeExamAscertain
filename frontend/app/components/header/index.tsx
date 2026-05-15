import {NavLink} from "react-router";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/50 backdrop-blur supports-backdrop-filter:bg-white/60 dark:border-gray-800 dark:bg-gray-950/50">
            <div className="flex items-center uppercase text-sm">
                <div className={'lg:w-1/12 mr-10 flex justify-center items-center border-r border-gray-200 dark:border-gray-700'}>
                    <img src="/logo.png" alt="logo" className="h-24 w-auto block" />
                </div>
                <NavLink to={'/'} className={'mr-4'}>Dashboard</NavLink>
                <NavLink to={'/patients'}>Patients</NavLink>
            </div>
        </header>
    )
}