import Footer from "./Footer";
import Navbar from "./Navbar";
import { Helmet } from "react-helmet-async";

export default function Newinner() {
    return (
        <>
        <Helmet>
  <title>OFFSTRIKE Latest News | International Esports Coverage</title>
  <meta name="description" content="Read the latest OFFSTRIKE (OFS) esports news, tournament updates, professional CS2 coverage, and global gaming insights." />
</Helmet>

            <Navbar />
            <section className="py-24 bg-background rich-text">
                <div className="container  px-6 max-w-5xl text-center">
                  <h2 className="btn-neon-red-text font-orbitron text-start text-4xl md:text-6xl font-black mb-12">
  Offstrike 1.0
</h2>


                    <div className="space-y-8 text-lg text-muted-foreground leading-relaxed max-w-4xl text-start">
                        <p>
                            We are happy to announce Offstrike, a Counter-Strike 2 tournament organized by ViderGG x Spotcomm, taking place in Karachi, Pakistan at Dreamworld Resort.

                        </p>


                        <p>The tournament will be played entirely as a LAN event  and will feature 6 teams.</p>
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">
                            Tournament Dates & Stages
                        </h2>
                        <ul className="ul">
                            <li>Group Stage: March 23rd–26th, 2026</li>
                            <li>Played on LAN in a controlled studio environment</li>
                            <li>Final: March 28th, 2026</li>
                            <li>Played on LAN on the main stage at Dreamworld Resort</li>
                        </ul>

                        <p>There are no online stages. The full tournament is played on LAN.</p>
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">Prize Pool</h2>
                        <p >The tournament will have a total prize pool of USD 10,000, distributed as follows:</p>
                        <ul className="ul">
                            <li>
                                1st Place: USD 5,500

                            </li>

                            <li>
                                2nd Place: USD 2,500
                            </li>
                            <li>
                                3rd-4th Place: USD 1,000
                            </li>
                           
                        </ul>
                        <p>No additional appearance fees, revenue shares, or other forms of financial compensation will be provided beyond the stated prize pool.</p>
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">Teams & Regional Allocation</h2>
                        <p>The tournament will feature 6 teams, all selected via Direct VRS Invitations, allocated as follows:</p>
                        <ul className="ul">
                            <li>2 teams from Europe</li>
                            <li>2 teams from  Asia</li>
                            <li>2 teams from Pakistan</li>
                        </ul>
                        <p>There will be no open qualifiers and no wildcard invitations.</p>
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">VRS Filters Used</h2>
                        <p>Direct invitations will be based on the following VRS filters:</p>
                        <ul className="ul">
                            <li>
                                Europe

                            </li>

                            <li>
                                Asia
                            </li>
                            <li>
                                Pakistan
                            </li>

                        </ul>
                        <p className="font-bold">Our event aligns with Valve’s Ranked Tier 2 requirements.

                            HLTV.org, following our application, will determine which stages and matches count toward VRS. Ranking status cannot be guaranteed prior to confirmation</p>
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">Invite Procedure</h2>
                        <p>Direct VRS invitations will be issued in accordance with the following procedure:</p>
                        <ul className="ul">
                            <li>
                                Invitations will begin from Rank #1 of the applicable VRS list for each region

                            </li>

                            <li>
                                Teams ranked within the Top 12 of the Global VRS at the time of invitation will be skipped
                            </li>
                            <li>
                            Invitations will begin with the highest-ranked eligible team (Rank #1) and proceed downward in rank order.
                            </li>
                            <li>
                                If an invited team declines or does not respond within a reasonable timeframe, the next eligible team in the ranking order will be invited
                            </li>
                        </ul>

                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">Invitation & Seeding Lists</h2>

                        <ul className="ul">
                            <li>
                                Invitation start date: January 17th, 2026

                            </li>

                            <li>
                                VRS list used for invitations: Latest published VRS list as of January 16th, 2026
                            </li>
                            <li>
                                VRS list used for seeding: Latest published VRS list as of January 16th, 2026
                            </li>

                        </ul>
                        <p>The same VRS publication will be used for both invitations and seeding.</p>
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">Tournament Format</h2>
                        <h3 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">Group Stage</h3>
                        <ul className="ul">
                            <li>
                                2 groups of 3 teams

                            </li>

                            <li>
                                Round-robin format within each group
                            </li>
                            <li>
                                All matches played on LAN
                            </li>

                        </ul>
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">Final</h2>
                        <ul className="ul">
                            <li>
                                Winner of Group A vs Winner of Group B

                            </li>

                            <li>
                                Single LAN Grand Final played on the main stage
                            </li>


                        </ul>
                        <h4 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">Travel & Accommodation</h4>
                        <h4>All invited teams will be provided with:</h4>
                        <ul className="ul">
                            <li>
                                Full international travel

                            </li>

                            <li>
                                Accommodation for the duration of the tournament
                            </li>
                            <li>Local transportation</li>
                            <li>Teams will reside and compete on-site at Dreamworld Resort.</li>
                        </ul>
                        {/* <p>Teams will reside and compete on-site at Dreamworld Resort.</p> */}
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text" >Eligibility, Integrity & Conduct Rules</h2>
                        <h2>Offstrike reserves the right to disqualify any team or player if any player on the roster:</h2>
                        <ul className="ul">
                            <li>
                                Is banned by ESL FACEIT Group, ESIC, or other major tournament organizers

                            </li>

                            <li>
                                Is banned by Valve Anti-Cheat (VAC)
                            </li>
                            <li>Is banned on any major anti-cheat platform, including but not limited to FACEIT or Akros</li>
                            <li>Is currently banned from participating in any ViderGG, Spotcomm, or Offstrike tournament</li>
                            <li>Violates the Offstrike Code of Conduct or Dreamworld Resort policies</li>
                            <li>These rules are applied objectively and equally to all teams.</li>
                        </ul>
                        {/* <p>These rules are applied objectively and equally to all teams.</p> */}
                        <h2 className="font-orbitron text-start text-3xl md:text-5xl font-black mb-12 text-foreground btn-neon-red-text">General</h2>
                        <p>Offstrike reserves the right to amend this document if necessary. Any changes will be published publicly prior to taking effect </p>

                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}