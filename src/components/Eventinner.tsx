import Footer from "./Footer";
import { Helmet } from "react-helmet-async";

import Navbar from "./Navbar";

export default function Eventinner() {
    return (
        <>
        <Helmet>
  <title>OFFSTRIKE Event Details | Global CS2 Tournament News</title>
  <meta name="description" content="Get detailed information about OFFSTRIKE (OFS) esports events, match schedules, tournament formats, and international CS2 competition updates." />
</Helmet>

            <Navbar />
            <section className="py-24 bg-background rich-text">
                <div className="container  px-6 max-w-5xl text-center">
                    <h2 className="btn-neon-red-text font-orbitron text-start text-4xl md:text-6xl font-black mb-12">
                        EVENT INFO
                    </h2>


                    <div className="space-y-8 text-lg text-muted-foreground leading-relaxed max-w-4xl text-start">
                        <p>
                            OFFSTRIKE 2026 presents Pakistan’s first ever Tier-2 INTERNATIONAL Counter-Strike 2 CHAMPIONSHIP VRS ranked tournament powered by Spotcomm Global’s network expertise and Vider Media production excellence, this premier tournament brings together six elite teams, including two from Europe, two from Southeast Asia, and two from Pakistan’s rising talents, set to take place from March 25th to 28th, 2026, the teams will clash for the title and a $10,000 prize pool on the global stage at the esteemed Dreamworld Resort Hotel & Golf Course in Karachi.
                        </p>


                        <p>This tournament is set to be a standout event on the global Counter-Strike 2 esports stage, featuring elite teams from multiple regions, all competing for the international recognition, promising world-class competition and unforgettable moments equally for fans and players.</p>

                        <p>Join us at OFFSTRIKE 2026 as Pakistan welcomes the world’s premier Tier-2 INTERNATIONAL Counter-Strike 2 tournament in a captivating event of skills and esports excellence.</p>

                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">
                            EVENT VENEU

                        </h2> <br />
                        <strong>DREAMWORLD RESORT HOTEL & GOLF COURSE, KARACHI</strong>


                        <p>The resort has scenic hilltop chalets with breathtaking views all around. It boasts Pakistan's largest freshwater pool, an artificial sea for fun in the water, thrilling amusement rides, exciting Go-Karting tracks, Desert Safari adventures, and a wide range of adventure sports. Everything here is built to create non-stop excitement for visitors of all ages</p>

                        <p >Experience a wonderful range of dining choices curated for guests, along with world-class sports facilities and a wide selection of indoor games. The venue features advanced technology and high-speed connectivity, creating an ideal setting for both e-sports action and professional networking. This premium venue sets the perfect stage for Pakistan’s first ever international Counter-Strike2 e-sports event, seamlessly blending luxury comforts, and entertainment to engage players, fans, and visitors.</p>

                        <strong>PARTICIPATING TEAMS WILL BE ANNOUNCED SOON</strong>

                        <strong>CONTENDERS/ TALENT LINE UP:</strong>
                        <h3>PRIZE POOL:</h3>
                        <table className="border-collapse border border-gray-400 ">

                            <tbody>
                                <tr>
                                    <td className="border border-gray-300 w-96 ">PRIZE POOL</td>
                                    <td className="border border-gray-300 w-96">$10,000</td>
                                </tr>

                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}