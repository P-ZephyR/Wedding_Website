export default function Navbar() {
    return (
        <nav className="w-full p-6 flex justify-between items-center">
            <h1 className="font-bold text-xl">
                Tyler & Amelia
            </h1>

            <div className="flex gap-6">
                <a href="/">Home</a>
                <a href="/story">Gallery</a>
                <a href="/details">Registry</a>
                <a href="/rsvp">RSVP</a>
                <a href="/schedule">Schedule</a>
                <a href="/venue">Venue</a>
                <a href="/dresscode">Dress Code</a>
            </div>
        </nav>
    );
}