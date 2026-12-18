import logo from '@/assets/logo_2.png';

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center overflow-hidden rounded-md bg-white p-0.5">
                <img
                    src={logo}
                    alt="Riverside Chapel"
                    className="h-full w-full object-contain"
                />
            </div>
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-bold">
                    Riverside Chapel
                </span>
                <span className="truncate text-[11px] text-muted-foreground">
                    Admin Portal
                </span>
            </div>
        </>
    );
}
