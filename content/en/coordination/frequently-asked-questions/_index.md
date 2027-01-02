---
title: Frequently Asked Questions
description: ''
type: docs
weight: 5
---

___
---
title: "Amateur Radio Frequency Coordination FAQ"
linkTitle: "FAQ"
weight: 90
description: "Answers on coordination authority, applications, digital modes, maintenance, and interference."
---

> *Note for editors:* This draft consolidates common frequency coordination questions into five sections plus a quick-reference glossary. Before publishing, double-check any council-specific items—such as membership policies, fee structures, trial/construction window lengths, and contact URLs—to match your organization’s current bylaws and bandplan.

## 1. Authority, Role & Definitions

<details>
<summary>What is frequency coordination, and why is it necessary?</summary>

Frequency coordination is the voluntary, community-led process of assigning repeater and auxiliary station channels (frequencies) so neighboring systems don’t interfer with (step on) each other. Because amateur radio spectrum is a shared resource—and VHF/UHF frequencies in particular can easily get crowded around metro areas—putting a new repeater on the air without checking who is already using that pair, or an adjacent channel, can cause disruptive co-channel or adjacent-channel interference. Coordination keeps the bands usable, reliable, and welcoming for everyone.

</details>

<details>
<summary>What does a frequency coordinator do, and what authority (if any) do councils have?</summary>

A frequency coordinator acts as a volunteer record keeping and engineering resource for local repeater spectrum mnagement. Using proposed repeater site specific data (example include, but are not limited to: location, band emmisions designator, ERP, antenna heigth, ...) as well as terrain data, propagation modeling, and knowledge of existing systems, they identify and recommend frequency pairs that are unlikely to cause interference with other coordinated repeaters. 

It’s important to note that coordination councils are **not** government agencies and do not issue FCC licenses or enforce laws. Instead, their authority comes from FCC Part 97 rules—specifically §97.205(c)—which states that if harmful interference occurs between a coordinated repeater and an uncoordinated one, the **uncoordinated station** bears primary responsibility for resolving it. Councils are recognized by the amateur radio community (and often affiliated with national bodies like the National Frequency Coordinators' Council) to serve as the neutral referee that makes that rule work in practice.

</details>

<details>
<summary>What are coordinated frequencies, bandplans, and channels?</summary>

* **Coordinated frequencies** are specific input/output pairs (channels) officially registered to a repeater trustee for a defined location and set of repeater site engineering design parameters.
* **Bandplans** are community agreements that divide each amateur band into organized sub-band such as FM analog voice repeaters, analog and digital simplex, weak-signal SSB/CW, and satellite sub-bands. The adoption of sub-band allows incompatible modes stay out of each other’s way.
* **Channels** are a listing of frequencies recommended for use with the goal of efficient use of the shared Amateur Radio Service spectrum. Channels may be coordinated (examples include coordinated repeater frequencies) or uncoordinated (examples include simplex). Channels are determined using the frequency range (from the band plan) divided up by the channel spacing for the defined sub-band mode (ex. 25kHz for UHF analog voice or 12.5 kHz for a narrow bandwidth DMR channel). 

</details>

<details>
<summary>Which station types can be coordinated (voice repeaters, digital modes, ATV, links, beacons, remote bases)?</summary>

While most people think of analog FM voice repeaters first, coordination councils generally oversee a much wider mix of fixed, unattended, or wide-area stations, including:
* **Analog and digital voice repeaters** (FM, DMR, D-STAR, System Fusion/C4FM, P25, NXDN, ...)
* **Point-to-point link stations** connecting repeater sites together
* **Propagation beacons** and **remote bases**

Because each mode may occupy a different amount of bandwidth and has unique interference characteristics, coordinating them under one roof helps prevent a wideband signal from unexpectedly interfering (even if unintentional) owith a fellow amateur radio operator.

</details>

<details>
<summary>How are councils governed, and how are coordinators/directors selected?</summary>

The Michigan Area Repeater Council operate as nonprofit, volunteer-run organizations governed by bylaws, procedures, and standards governed and overseen by a board of directors. Membership is typically made up of local repeater trustees, radio clubs, and interested amateurs within the lower peninsula of Michigan. Directors, officers, and frequency coordinators are usually elected by the membership or appointed by the board based on their technical expertise, professionalism, and willingness to contribute significant ammounts of time supporting teh amateur radio community. Because councils are peer-run, getting involved—even just by attending meetings or keeping your club’s listings current—directly helps keep the process transparent and responsive.

</details>

## 2. Applications, Eligibility & Fees

<details>
<summary>Do I have to have coordination, and what happens if a station is uncoordinated?</summary>

Technically, you are not legally required to have frequency coordination to put a repeater on the air—FCC Part 97 doesn’t prohibit uncoordinated operation. However, skipping coordination is a bit like building a house without checking property lines. You may find after investment of time and money, it is unable to be used. 
>Under **FCC §97.205(c)**, if harmful interference occurs between a coordinated repeater and an uncoordinated one, the uncoordinated station bears the primary responsibility for resolving it—even if that means turning down power, changing antennas, or shutting off altogether. Getting coordinated protects your investment in time, hardware, and site leases while keeping you on good terms with neighboring trustees.

</details>

<details>
<summary>Is council membership required, and are there coordination fees or dues?</summary>

MARC does **not** require you to be a dues-paying member just to apply for coordination, though membership is encouraged since it gives you or your club voting rights and helps fund MARC operating expenses including database hosting, mapping software, and annual meetings. Membership fees are modest,covering administrative processing or ongoing council operations.

</details>

<details>
<summary>What technical data is required to apply (site, height, power, antenna, tones/modes)?</summary>

So you want to install and operate a repeater system?

To run an accurate propagation and interference study, a coordinator needs a clear picture of what your station will actually put on the air. Most applications ask for:
* **Trustee and contact details** (callsign, email, phone, and sponsoring club if applicable)
* **Exact site coordinates** (latitude/longitude) and ground elevation
* **Antenna specifications** (height above ground, gain, pattern—omnidirectional vs. directional—and azimuth if directional)
* **Transmitter parameters** (output power, feedline loss, Effective Radiated Power, and emission mode/bandwidth)
* **Access and operational details** (preferred band, requested CTCSS/DCS/NAC/Color Code, linking plans, and whether the repeater will be open or closed)

Providing accurate, real-world, and realistic information upfront—rather than "best-case" guesses—helps avoid delays and ensures your system will not cause interference with systems operated by other members of the amateur radio community.

</details>

<details>
<summary>How long does coordination take, and why can applications be delayed or denied?</summary>

There are a number of facors that can impact how long it takes to receive coordination for a new or re-coordinated repeater system:
>* How many pending request were received ahead of your and are in process. 
>> * Requests are processed and coordinated frequency pairs are assigned in the order they are received. There are limited coordinate channels available in many areas and earlier requests are filled first.
> *How close is your propsed repeater site to another coordination area authority?
>> * MARC coordinators are required to clear proposed coordinations for sites within a specified distance of another coordination authority's area to ensure interfernece is not caused across state lines.
>> * Agreement with adjacent area coordination authorities allow 30 days for a response and clearance.
>> ** Multiple adjacent area coordinator may have to clear a proposed channel for a Michigan repeater. If one rejects the proposal, the prosess resets with attempting to find a channel that clears in MI before going out again to the adjacent areas.
### The most common issue slowing the coordination process>
> * REQUESTS FOR COORDINATION ARE RECEIVED INCOMPLETE OR WITH OBVIOUS ERRORS.
>> * Not only does this delay your request, it also delays the requests submitted after your's while your request is cleaned up!
>> * PLEASE: Do a thorough job of engineering and defining your system before submitting your request.


Keep in mind, frequency coordinators are volunteers, often balancing full-time jobs, families, and other responsibilities.Turnaround times typically range from **a few weeks to a few months**. Simple requests in rural areas with plenty of open spectrum move fastest, while applications in congested metro corridors or near MARC area borders require extra back-and-forth with neighboring coordinators.

Delays or denials usually happen for one of three reasons: **incomplete paperwork** (missing coordinates or antenna data), **no interference-free pair available** at the requested site/height, or **potential overlap** with an existing coordinated system. If a request is denied, coordinators will generally explain why and work with you on possible alternatives.

</details>

<details>
<summary>Are there open frequencies available (e.g., 2m/70cm), and why can't I pick an apparently quiet pair?</summary>

In many suburban and rural areas, open pairs are still available—especially on 70 cm (440 MHz), 1.25 m (222 MHz), or 900 MHz—while 2 meters (144 MHz) tends to be heavily subscribed near major cities.

As for why you can't just claim a pair that sounds quiet on your scanner, a frequency can appear silent for several valid reasons:
* A coordinated repeater may be **temporarily off-air** for tower repairs or equipment upgrades.
* The pair may be **assigned to a low-activity system** or a directional/linked repeater whose signal doesn't reach your specific driveway.
* The frequency may be **in the middle of a trial period** or reserved for a pending application.
* A nearby system might use a **different CTCSS tone** or digital mode, meaning your radio's squelch simply keeps it hidden.

A quiet repeater input or output frequency is a good starting point, but only a coordinator's database provides the complete picture.

</details>

## 3. Digital Modes, Splits & Spectrum Policy

<details>
<summary>How do analog and digital voice modes (D-Star, C4FM, narrowband) coexist or get coordinated?</summary>

MARC has historically treated analog and digital voice modes as neighbors sharing the same highway—just with different lane widths and sensitivities. In the 70 cm band, narrow band channels have been place in the interstitial channels between the 25 kHz channel spacing use for the FM wideband repeaters. Distance standards are used for these channels spaced 12.5 kHz from the 25 kHz spaced analog channels.

Narrowband digital modes (like **D-STAR**, **DMR**,  **P25**, and **NXDN**) occupy less bandwidth than traditional 25 kHz-spaced wideband FM, which allows councils to make better use of crowded bands. However, digital receivers don't always handle adjacent-channel analog splashover gracefully, and digital-to-analog interference often sounds like harsh static or buzzing rather than intelligible speech. Coordinators manage this by spacing incompatible modes appropriately.

In December 2026, a new 70 cm sub-band was initiated for narrowband mode use.

</details>

<details>
<summary>Why do regional bandplans differ (splits, inversions, spacing, simplex/linked/crossband rules)?</summary>

If you’ve ever traveled across state lines and noticed that repeater offsets or channel spacing suddenly look different, you’re seeing regional bandplanning in action. In the U.S., bandplans aren't rigidly dictated by the FCC down to the kilohertz; instead, they evolved organically based on **local terrain, population density, and historical equipment availability**.
* **Channel spacing** may be 15 kHz in some regions and 20 kHz in others to fit more pairs into a metro area.
* **Splits and inversions** (whether the input is higher or lower than the output) occasionally vary on 70 cm or 23 cm to avoid local commercial or government interference.
* **Simplex, linked, and crossband rules** are tailored to protect weak-signal users, hotspots, and point-to-point links. Checking the local council’s bandplan before programming a new system—or a mobile rig for a road trip—saves a lot of guesswork.

</details>

<details>
<summary>Why are CTCSS/DCS tones used, and why are some repeaters/autopatches closed?</summary>

**CTCSS (PL) and DCS tones** are sub-audible signals transmitted alongside your voice so a repeater only opens its transmitter for intended users—not random RF noise, intermodulation, or distant stations on the same frequency. Think of tone squelch as a polite filter rather than a padlock; most open repeaters publish their tones freely.

As for **closed repeaters or autopatches**, clubs and private groups sometimes restrict access to members only (often using unpublished tones, DTMF codes, or digital ID lists). While amateur radio encourages open camaraderie, Part 97 allows licensees to manage access to their own private equipment—often to reserve bandwidth for public service drills, private linking, or club-funded infrastructure.

</details>

## 4. Maintenance, Changes & De-Coordination

<details>
<summary>Why should I update/modify repeater records, verify annual data, or change a trustee/contact?</summary>

Keeping your coordination record accurate is one of the easiest ways to protect your coordination. MARC requires an **annual verification** asking trustees to confirm that their repeater is still on the air and that repeater system engineering parameters and contact details haven't changed. You can usually submit updates—including transferring a repeater to a new trustee or sponsoring club—through MARC's Technical Data Sheet (TDS) web form. 

If you step down as trustee, submitting a signed transfer confirmation ensures the new caretaker keeps the coordinated status without accidentally triggering a lapse.

</details>

<details>
<summary>Which changes (moves, power increases, mode swaps) require re-coordination?</summary>

As a rule of thumb, any change that alters **where your signal goes** or **how much spectrum it uses** requires advance review by your coordinator. That includes:
* Moving the transmitter site (even by a mile or two, especially onto a taller hill)
* Increasing transmit power or antenna gain
* Raising antenna height or changing a directional pattern
* Switching emission modes (e.g., converting an analog FM repeater to DMR or adding a dual-mode digital controller)

Routine maintenance—like swapping a failing coax cable, replacing a duplexer, or changing a backup battery with like-for-like specs—usually doesn't require re-coordination. When in doubt, shoot your coordinator a quick note *before* climbing the tower.

</details>

<details>
<summary>What should I do if a repeater goes off-air or I spot inaccurate database listings?</summary>

Equipment fails, tower leases end, and winter ice happens—coordinators completely understand that. If your repeater goes down for maintenance or a move (will likely require re-coordination), let your MARC coordinator know right away so they can mark it as **"temporarily off-air"** and process accordingly, rather than assuming it’s abandoned.

If you’re an operator who spots an outdated listing (wrong tone, dead repeater, or incorrect location), reporting it to MARC helps keep directories reliable for everyone. Just keep in mind that MARC attempts to verify reports directly with the trustee before making any changes to an official record.

</details>

<details>
<summary>What triggers trial periods, status changes, or loss of coordinated status?</summary>

When a new coordination is issued, MARC places the station on a **Provisional**  to allow system installation and to begin operation. Once MARC is notified the repeater system is operational, it moves to full coordinated status.

Loss of coordination (**de-coordination**) isn't used as a punishment for minor hiccups, and MARC generally makes multiple attempts to reach a trustee first. It typically happens only when a repeater:
* Fails to go on the air before its construction window expires (without requesting an extension)
* Remains off-air for an extended period without notifying the council
* Operates persistently outside its approved technical parameters and causes unresolved interference
* Fails to respond to repeated annual verification request notifications or the trustee’s contact information is not current and the trustee is  unreachable

In short, staying responsive and keeping your coordinator in the loop is the simplest way to keep your system protected for the long haul.

</details>

## 5. Interference, Disputes & Enforcement

<details>
<summary>What steps should I take for interference on my coordinated frequency?</summary>

While MARC provide coordination service to the amateur community, MARC does not perform an enforcement role. Instead, MARC simply provides documentation of coordination status for the "protected" repeater.

Whether you’re dealing with a drifting transmitter, a new repeater popping up nearby, or malicious jamming, a calm, methodical approach gets the best results:
1. **Verify your own station first.** Double-check your antenna, feedline, filters, and receiver front end to make sure the problem isn’t local noise, intermodulation, or a hardware fault at your own site.
2. **Gather objective facts and evidence.** Log the date, time, frequency, signal strength, audio recordings (if possible), and any identifying callsigns or patterns.
3. **Talk neighbor-to-neighbor.** If the interference is from another legitimate amateur station, reach out directly and politely. Most interference issues are unintentional—a misprogrammed tone, a stuck transmitter, or a misunderstanding about coverage—and get solved quickly with a friendly phone call or email.
4. **Involve your frequency coordinator.**
   * **On a coordinated frequency:** If a direct conversation doesn’t resolve it, share your documentation with your council’s coordinator. They can verify both stations' coordination status, identify whether the other station is uncoordinated or operating outside its approved footprint
   * **On an uncoordinated frequency:** You can still ask the coordinator for advice, though your options are more limited. Under FCC rules, if your uncoordinated station is interfering with a coordinated repeater, **you** are expected to yield, reduce power, change tone/antenna patterns, or move to another frequency.
5. **Escalate only as a last resort.** For deliberate, malicious interference or unresolved regulatory violations, councils can’t issue fines or pull licenses—but a well-documented log can be forwarded to the ARRL Volunteer Monitor program or the FCC Enforcement Bureau.

</details>

<details>
<summary>Who is responsible for illegal transmissions or rule violations on a repeater?</summary>

As a general rule, the **control operator** and the **station licensee (trustee)** share responsibility for keeping transmissions legal and in compliance with Part 97. That said, the FCC recognizes that repeater trustees can’t monitor every single word spoken around the clock. Under §97.205(g), if an unauthorized or illegal user keys up a repeater, the trustee is not automatically held liable for what that third party says—*provided* the repeater has reasonable control capability (such as a remote shutdown link, timeout timer, or CTCSS access) and the trustee acts promptly to shut down or restrict the system if abuse occurs.

</details>

<details>
<summary>How do adjacent councils coordinate spillover coverage and cross-border disputes?</summary>

Radio waves don’t stop at state lines, county borders, or international boundaries, so neighboring councils routinely work together through **inter-council coordination agreements**. When a proposed repeater is close enough (typically 100 miles) to a border that its signal could reach into another council’s territory (or across the U.S./Canada or U.S./Mexico border), the home coordinator shares the proposed technical details with the adjacent council for review before issuing Provisional approval. If a dispute pops up over spillover coverage or an existing border-area pair, both councils compare coordination details, field measurements, and historical coordination dates to negotiate a fair solution—such as tweaking antenna patterns, adding directional gain away from the border, adjusting CTCSS tones, or finding a cleaner alternative pair.

</details>

## Appendix: Quick-Reference Glossary & Directory Codes

### Common Frequency Coordination Terms

| Term | Plain-Language Meaning |
| :--- | :--- |
| **Adjacent-Channel Interference** | Splatter or desense caused by a transmitter operating on a neighboring frequency pair rather than the exact same pair. |
| **Bandplan** | Community-agreed allocation of sub-bands, offsets, and modes within an amateur band (such as FM repeaters, simplex, or weak-signal segments). |
| **Co-Channel Interference** | Unwanted overlap between two stations sharing the same frequency pair within overlapping RF footprints. |
| **Coordinated Status** | Formal registration of a repeater or auxiliary station’s technical parameters after review by a recognized coordination council. |
| **De-Coordination** | Removal of coordinated status—typically after an expired construction window, extended silence, unapproved changes, or unresolved interference. |
| **ERP (Effective Radiated Power)** | Transmitter output power adjusted for feedline/cavity losses and antenna gain (referenced to a dipole unless noted as EIRP). |
| **Inversion / Non-Standard Split** | A repeater input/output offset that reverses the regional default (for example, `+` instead of `-` on 2 m or 70 cm). |
| **Intermodulation (IMD)** | Mixer products created when two or more strong RF signals combine in a non-linear receiver front end or cavity, generating "phantom" frequencies. |
| **Split (Offset)** | The megahertz or kilohertz difference between a repeater’s receiver (input) frequency and transmitter (output) frequency. |
| **Provisional Coordination** | A temporary window (3 months) after coordination approval to build, test, and notify MARC of system on-air operation. |
| **Trustee** | The licensed amateur (or designated club trustee) legally accountable for a repeater’s station ID, control capability, and coordination records. This is ultimately the licensed amater operator associated with the repeaters callsign. |
