// Kalender konten sebulan (4 minggu) untuk Exa Media. Jadwal dihitung dari pola mingguan,
// sehingga jumlahnya selalu cocok dengan isi paket: 16 feed, 4 Reels, 12 Story. Gaya di styles/examedia.css.

const DAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

/** Pola satu minggu (indeks hari 0 = Senin). 4 feed + 1 Reels + 3 Story per minggu, dikali 4 minggu. */
const WEEK = {
    feed: [0, 1, 3, 5],
    reel: [4],
    story: [0, 2, 4],
};
const WEEKS = 4;

export type CalendarLegend = { feed: string; reel: string; story: string };

export function ContentCalendar({ legend }: { legend: CalendarLegend }) {
    const total = {
        feed: WEEK.feed.length * WEEKS,
        reel: WEEK.reel.length * WEEKS,
        story: WEEK.story.length * WEEKS,
    };
    return (
        <figure className="cal" aria-label={`Contoh kalender konten sebulan: ${total.feed} ${legend.feed}, ${total.reel} ${legend.reel}, ${total.story} ${legend.story}`}>
            <div className="cal-grid" aria-hidden="true">
                {DAYS.map((d) => (
                    <span className="cal-dow" key={d}>
                        {d}
                    </span>
                ))}
                {Array.from({ length: WEEKS * 7 }, (_, n) => {
                    const dow = n % 7;
                    return (
                        <span className="cal-day" key={n}>
                            <small>{n + 1}</small>
                            <span className="cal-marks">
                                {WEEK.feed.includes(dow) && <i className="c-feed">Feed</i>}
                                {WEEK.reel.includes(dow) && <i className="c-reel">Reels</i>}
                                {WEEK.story.includes(dow) && <i className="c-story">Story</i>}
                            </span>
                        </span>
                    );
                })}
            </div>
            <figcaption className="cal-key">
                <span>
                    <i className="c-feed" aria-hidden="true">Feed</i>
                    <b>{total.feed}</b> {legend.feed}
                </span>
                <span>
                    <i className="c-reel" aria-hidden="true">Reels</i>
                    <b>{total.reel}</b> {legend.reel}
                </span>
                <span>
                    <i className="c-story" aria-hidden="true">Story</i>
                    <b>{total.story}</b> {legend.story}
                </span>
            </figcaption>
        </figure>
    );
}
