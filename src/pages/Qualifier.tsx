import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";


const Qualifier = () => {


    const DEADLINE = new Date("2026-02-07T15:00:00+05:00").getTime();

    const [timeLeft, setTimeLeft] = useState({
        d: "00",
        h: "00",
        m: "00",
        s: "00",
    });

    const [registrationOpen, setRegistrationOpen] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date().getTime();
            const diff = DEADLINE - now;

            if (diff <= 0) {
                clearInterval(timer);
                setRegistrationOpen(false);
                setTimeLeft({ d: "00", h: "00", m: "00", s: "00" });
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);

            setTimeLeft({
                d: String(days).padStart(2, "0"),
                h: String(hours).padStart(2, "0"),
                m: String(minutes).padStart(2, "0"),
                s: String(seconds).padStart(2, "0"),
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);
    return (
        <>
            <Helmet>
                <title>
                    Offstrike 2026 Pakistan Open Qualifier | CS2 Esports Tournament
                </title>
                <meta
                    name="description"
                    content="Join the Offstrike 2026 Pakistan Open Qualifier for Counter-Strike 2. Compete online and qualify for the official CS2 LAN event in Karachi."
                />
            </Helmet>

            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(rgba(0,0,0,.55),rgba(0,0,0,.55))",
                }}
            />

            <div className="hero">
                <main className="relative z-10 mx-auto max-w-6xl px-6 py-16 text-center ">
                    {/* top logo */}
                    <img
                        src="/logo.png"
                        loading="lazy"
                        alt="offstrike logo"
                        className="mx-auto   drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] mb-8"
                    />
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-xs font-semibold  shadow-sm">
                            Organised by:
                            <Link
                                to="https://vidermedia.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Vidermedia
                            </Link> &
                            <Link
                                to="https://spotcommglobal.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Spotcomm Global
                            </Link>
                        </div>
                        <h2 className="mt-5 heading text-6xl sm:text-5xl font-poppins font-bold leading-tight drop-shadow-lg">
                            Offstrike 2026 - Pakistan Open Qualifier
                        </h2>
                        <p className="mt-3 text-sm sm:text-base ">
                            7th Feb Registrations Open - 14th Feb Registration closes - 16th Feb Qualifier Begins
                        </p>
                    </div>
                    {/* slogan */}
                    <div className="relative mt-8 flex justify-center">
                        <div className="relative inline-block rotate-[-2deg]">
                            <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl bg-emerald-900/60 blur-sm" />
                            <div className="relative rounded-xl border border-emerald-600/40 bg-gradient-to-br animation px-5 py-2 font-bold  tracking-wide">
                                ✦ First CS2 International Event In Pakistan ✦
                            </div>
                        </div>
                    </div>
                    {/* countdown */}
                    <section id="countdownWrap" className="mt-8 text-center">
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400 bg-white/20  px-3 py-1 text-xs font-semibold ">
                            Registration Openen In
                        </span>
                        <div className="grid grid-cols-4 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mt-3 rounded-xl border border-emerald-600/40 animation px-5 py-2 font-bold tracking-wide">
                            <div>
                                <div className="text-3xl sm:text-4xl font-poppins font-bold">
                                    {timeLeft.d}
                                </div>
                                <div className="text-xs uppercase">Days</div>
                            </div>
                            <div>
                                <div className="text-3xl sm:text-4xl font-poppins font-bold">
                                    {timeLeft.h}
                                </div>
                                <div className="text-xs uppercase">Hours</div>
                            </div>
                            <div>
                                <div className="text-3xl sm:text-4xl font-poppins font-bold">
                                    {timeLeft.m}
                                </div>
                                <div className="text-xs uppercase">Minutes</div>
                            </div>
                            <div>
                                <div className="text-3xl sm:text-4xl font-poppins font-bold">
                                    {timeLeft.s}
                                </div>
                                <div className="text-xs uppercase">Seconds</div>
                            </div>
                        </div>

                        <div className="mt-4 text-[11px] /80">
                            PKT · 7 Feb 2026, 11:00 PM
                        </div>

                    </section>

                    <section className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="card p-6">
                            <h3 className="text-2xl font-poppins font-semibold">Register — CS2</h3>
                            <p className="text-sm /90 mb-4">
                                7th Feb Registrations Open - 14th Feb Registration closes - 16th Feb Qualifier Begins
                            </p>

                            <Link
                                to={registrationOpen ? "#" : "#"}
                                aria-disabled={!registrationOpen}
                                className={`sheen relative inline-flex items-center justify-center rounded-2xl px-6 py-3 font-poppins font-semibold btn-disabled text-white
    ${registrationOpen
                                        ? "btn-neon-red hover:scale-[1.03]"
                                        : "btn-disabled opacity-50 cursor-not-allowed"
                                    }`}
                            >
                                {registrationOpen ? "Start Registration" : "Registration Closed"}
                            </Link>

                            <div className="mt-4 text-xs /80">
                                📅 Reg close: <b> 14th Feb </b>
                            </div>
                        </div>
                        <div className="card p-8">
                            <h3 className="text-xl font-poppins font-semibold mb-4">
                                Live Brackets
                            </h3>

                            <div className="flex flex-wrap justify-center gap-4">

                                <Link
                                    to="#"
                                    className="sheen inline-flex items-center justify-center rounded-2xl px-6 py-3 font-poppins btn-disabled font-semibold btn-neon-red    "
                                >
                                    View CS2 Brackets
                                </Link>
                            </div>
                            <p className="mt-4 text-xs /70 text-center">
                                Brackets are hosted on Challonge and refresh in real time.
                            </p>
                        </div>
                    </section>

                    {/* discord */}
                    <section className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="card p-8">
                            <h3 className="text-xl font-poppins font-semibold mb-2">
                                Join Official Discord
                            </h3>
                            <p className="text-sm /90 mb-4">
                                All participants must join the official Discord server. Valorant
                                matches and brackets will be managed there.
                            </p>
                            <Link
                                to="https://discord.gg/dEyJJNfPR5" target="_blanke"
                                className="sheen relative inline-flex items-center justify-center rounded-2xl px-6 py-3 font-poppins font-semibold text-white btn-neon-red shadow-lg hover:scale-[1.03]"
                            >
                                Join Discord
                            </Link>
                        </div>
                        <div className="card p-8 content-center flex flex-wrap flex-col justify-center">
                            <h3 className="text-xl font-poppins font-semibold mb-4">Rulebooks</h3>
                            <div className="flex flex-wrap justify-center content-center items-center  gap-3">

                                <Link
                                    id="rb-cs2"
                                    to="https://drive.google.com/file/d/1ttCvYVmfE1QIuCSMxhQqGzrVmMBzeH3W/preview"
                                    data-to="/CS2Rulebook"
                                    target="_blanke"
                                    aria-disabled="true"
                                    className="sheen relative inline-flex items-center justify-center rounded-2xl px-6 py-3 font-poppins font-semibold text-white btn-neon-red shadow-lg hover:scale-[1.03] "
                                >
                                    CS2
                                </Link>

                            </div>
                            {/* <p className="mt-3 text-xs /70">
                                Rulebooks will unlock when registration opens.
                            </p> */}
                        </div>

                    </section>

                    <section className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm /90">
                        <div className="rounded-2xl bg-white/10 p-4 border border-white/20">
                            📅 Registrations Open: <b>7 FEB</b>
                        </div>
                        <div className="rounded-2xl bg-white/10 p-4 border border-white/20">
                            📅 Registrations Close: <b>14 FEB</b>
                        </div>
                        <div className="rounded-2xl bg-white/10 p-4 border border-white/20">
                            📅 Qualifier Begins: <b>16th Feb</b>
                        </div>
                    </section>
                    {/* FAQs */}
                    <section id="faq" className="mt-10">
                        <div className="card p-8 text-left">
                            <h3 className="text-2xl font-poppins font-semibold mb-4 text-center">
                                FAQs
                            </h3>
                            <div className="space-y-4 text-emerald-50">
                                <div>
                                    <p className="faq-q">
                                        What is this Open Qualifier for?
                                    </p>
                                    <p className="faq-a">
                                        This Open Qualifier will determine the final Pakistani team qualifying for the Offstrike CS2 LAN event, in line with Valve Tournament Operation Requirements.
                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">Who is eligible to participate?</p>
                                    <p className="faq-a">
                                        The Open Qualifier is open only to Pakistani rosters.
                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">Where will the qualifier be played?</p>
                                    <p className="faq-a">
                                        The qualifier will be played online on FACEIT, using Dammam servers.
                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">When does registration open and close?</p>
                                    <p className="faq-a">
                                        Registration opens: 7th February

                                    </p>
                                    <p className="faq-a">
                                        Registration closes: 14th February

                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">When does the qualifier begin?</p>
                                    <p className="faq-a">
                                        Qualifier start date: 16th February
                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">How many teams qualify from the Open Qualifier?</p>
                                    <p className="faq-a">
                                        The winner of the Open Qualifier will secure one slot in the Offstrike LAN event.
                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">Is the qualifier played on LAN?</p>
                                    <p className="faq-a">
                                        No. The Open Qualifier is played online. The main Offstrike tournament is fully played on LAN in Karachi, Pakistan.
                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">Are there any entry fees?</p>
                                    <p className="faq-a">
                                        No entry fee is required to participate.
                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">What rules apply?</p>
                                    <p className="faq-a">
                                        All matches will follow the official Offstrike Rulebook. Please refer to the Rulebook link for full details.
                                    </p>
                                </div>
                                <div>
                                    <p className="faq-q">Can teams or players be disqualified?</p>
                                    <p className="faq-a">
                                        Yes. Teams or players may be disqualified if any player is banned by Valve Anti-Cheat (VAC), ESL FACEIT Group, ESIC, or any other major anti-cheat or tournament integrity system.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            to="https://discord.gg/dEyJJNfPR5" target="_blanke"
                            className="sheen relative inline-flex items-center justify-center rounded-2xl px-6 py-3 font-poppins font-semibold text-white btn-neon-red shadow-lg hover:scale-[1.03]"
                        >
                            Contact
                        </Link>
                    </div>

                    <footer className="mt-12 py-8">
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 opacity-90">
                            <Link
                                to="https://spotcommglobal.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src="/whitelogo.png"
                                    loading="lazy"
                                    alt="Spotcomm Global"
                                    className=" w-auto object-contain hover:opacity-90 transition"
                                />
                            </Link>
                            <span className="hidden sm:block h-6 w-px bg-white/40" />
                            <Link
                                to="https://vidermedia.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src="/vider.png"
                                    loading="lazy"
                                    alt="Vider Media"
                                    className=" w-auto object-contain hover:opacity-90 transition"
                                />
                            </Link>
                            <span className="hidden sm:block h-6 w-px bg-white/40" />
                            <Link
                                to="https://dreamworld.pk/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src="/dream.png"
                                    loading="lazy"
                                    alt="New Partner"
                                    className=" w-auto object-contain hover:opacity-90 transition"
                                />
                            </Link>
                        </div>
                        <p className="mt-3 text-xs /70">
                            © 2026 Spotcomm &amp; ViderGG
                        </p>
                    </footer>
                </main>
            </div>
        </>


    )
}

export default Qualifier;