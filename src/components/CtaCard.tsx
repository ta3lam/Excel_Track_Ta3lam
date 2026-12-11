import { useAppContext } from '../contexts/AppContext';

// Where "get the full course" goes. Switch to learn.ta3lam.uk once it is live.
const CTA = {
  whatsapp: '201112011130',
  courseMessage: 'مهتم بكورس Excel لتحليل البيانات بالفيديو من تعلّم (جاي من excel.ta3lam.uk)',
  serviceMessage: 'عايز تدريب Excel لفريق شركتي (جاي من excel.ta3lam.uk)',
};
const ctaUrl = (message: string) => `https://wa.me/${CTA.whatsapp}?text=${encodeURIComponent(message)}`;

function track(cta: string, location: string) {
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  if (typeof gtag === 'function') gtag('event', 'cta_click', { cta, cta_location: location, site: 'excel' });
}

const TEXT = {
  ar: {
    title: 'عايز الكورس ده بالفيديو؟',
    body: 'نفس الدروس دي متسجلة بالفيديو، مع تمارين بتتصحح ومتابعة مباشرة مع م. أحمد عبد الستار.',
    course: 'اسأل عن الكورس على واتساب',
    service: 'عايز تدريب لفريق شركتك؟',
    brand: 'تعلّم · Ta3laM',
    tagline: 'مسارات مجانية لتحليل البيانات مع م. أحمد عبد الستار',
  },
  en: {
    title: 'Want this course on video?',
    body: 'The same lessons recorded on video, with graded exercises and direct follow-up from Eng. Ahmed Abdelsattar.',
    course: 'Ask about the course on WhatsApp',
    service: 'Training for your team?',
    brand: 'Ta3laM · تعلّم',
    tagline: 'Free data analysis tracks by Eng. Ahmed Abdelsattar',
  },
};

export function CtaCard({ location }: { location: string }) {
  const { lang } = useAppContext();
  const x = TEXT[lang];
  return (
    <>
      <aside className="mt-6 rounded-2xl border border-emerald-500/60 bg-white dark:bg-gray-800 p-5 shadow-sm">
        <div className="font-bold text-gray-900 dark:text-white mb-1.5">{x.title}</div>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">{x.body}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a
            href={ctaUrl(CTA.courseMessage)} target="_blank" rel="noopener"
            onClick={() => track('course', location)}
            className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {x.course}
          </a>
          <a
            href={ctaUrl(CTA.serviceMessage)} target="_blank" rel="noopener"
            onClick={() => track('service', location)}
            className="text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            {x.service}
          </a>
        </div>
      </aside>
      <footer className="mt-6 pt-4 pb-2 border-t border-gray-200 dark:border-gray-700/50 flex flex-wrap justify-between gap-3 text-xs text-gray-500 dark:text-gray-400">
        <div>
          <div className="font-semibold text-gray-700 dark:text-gray-200">{x.brand}</div>
          <div>{x.tagline}</div>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1" dir="ltr">
          <a className="hover:text-emerald-500" href="https://excel.ta3lam.uk/">Excel</a>
          <a className="hover:text-emerald-500" href="https://sql.ta3lam.uk/">SQL</a>
          <a className="hover:text-emerald-500" href="https://powerbi.ta3lam.uk/">Power BI</a>
          <a className="hover:text-emerald-500" href="https://python.ta3lam.uk/">Python</a>
        </div>
      </footer>
    </>
  );
}
