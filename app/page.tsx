"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Task = {
  id: number;
  title: string;
  description: string;
  category: "planning" | "design" | "launch";
};

const tasks: Task[] = [
  {
    id: 1,
    title: "تعیین هدف اصلی",
    description: "تعریف کنید چرا این پروژه مهم است و چه تاثیری دارد.",
    category: "planning"
  },
  {
    id: 2,
    title: "شناسایی مخاطبان",
    description: "گروه مخاطب را مشخص کنید تا تجربه کاربری هدفمند باشد.",
    category: "planning"
  },
  {
    id: 3,
    title: "خط داستان محصول",
    description: "یک روایت کوتاه بنویسید که ارزش پروژه را توضیح می‌دهد.",
    category: "design"
  },
  {
    id: 4,
    title: "نمونه اولیه سریع",
    description: "یک ماکاپ یا Prototype ساده بسازید تا ایده قابل لمس شود.",
    category: "design"
  },
  {
    id: 5,
    title: "آماده‌سازی پروداکشن",
    description: "محیط استقرار را آماده کنید و فرآیند Deploy را خودکار سازید.",
    category: "launch"
  },
  {
    id: 6,
    title: "اعلام عمومی",
    description: "با یک پیام واضح، آغاز پروژه را به مخاطبان اطلاع دهید.",
    category: "launch"
  }
];

const categoryLabels: Record<Task["category"], string> = {
  planning: "برنامه‌ریزی",
  design: "طراحی",
  launch: "راه‌اندازی"
};

export default function HomePage() {
  const [completedIds, setCompletedIds] = useState<number[]>([]);
  const completion = useMemo(() => {
    if (completedIds.length === 0) {
      return 0;
    }
    return Math.round((completedIds.length / tasks.length) * 100);
  }, [completedIds]);

  return (
    <main className="page">
      <section className="hero">
        <div className="hero__badge">شروع کنیم؟</div>
        <h1>
          مسیر <span className="hero__accent">آغاز پروژه</span> در یک نگاه
        </h1>
        <p>
          این داشبورد تعاملی به شما کمک می‌کند مسیر شروع یک پروژه تازه را
          مرحله‌به‌مرحله دنبال کنید، اعتماد تیم را جلب کنید و در نهایت با
          انرژی کامل وارد اجرا شوید.
        </p>
        <div className="hero__actions">
          <Link className="button button--primary" href="#plan">
            همین حالا اقدام کن
          </Link>
          <Link
            className="button button--ghost"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
          >
            مستندات Next.js
          </Link>
        </div>
      </section>

      <section id="plan" className="panel panel--spotlight">
        <header>
          <h2>چشم‌انداز ۳ مرحله‌ای</h2>
          <p>
            از ایده تا انتشار، سه گام اصلی پیش‌ رو شماست. روی هر بخش تمرکز کنید
            و اطمینان بگیرید چیزی را از قلم نمی‌اندازید.
          </p>
        </header>
        <div className="timeline">
          <article>
            <span className="timeline__step">۱</span>
            <h3>ایده‌پردازی عمیق</h3>
            <p>
              برنامه جلسه‌های هم‌سو سازی را بچینید، معیار موفقیت را مشخص کنید و
              مسئله را واضح بنویسید.
            </p>
          </article>
          <article>
            <span className="timeline__step">۲</span>
            <h3>تجربه کاربری</h3>
            <p>
              جریان اصلی کاربر را روی یک وایت‌برد ترسیم کنید و سناریوهای مهم را
              برای تست اولیه آماده کنید.
            </p>
          </article>
          <article>
            <span className="timeline__step">۳</span>
            <h3>لانچ تدریجی</h3>
            <p>
              اعلان انتشار، پایش خطا و مسیر دریافت بازخورد را تنظیم کنید تا
              Launch بی‌دردسر باشد.
            </p>
          </article>
        </div>
      </section>

      <section className="panel">
        <header>
          <h2>چک‌لیست پیشرفت</h2>
          <p>کارهای کلیدی را علامت بزنید تا آمادگی تیم را لحظه‌ای بسنجید.</p>
        </header>
        <div className="tasks">
          {tasks.map((task) => {
            const isDone = completedIds.includes(task.id);
            return (
              <label
                key={task.id}
                className={`task-card task-card--${task.category} ${
                  isDone ? "task-card--done" : ""
                }`}
              >
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={(event) => {
                    setCompletedIds((prev) => {
                      if (event.target.checked) {
                        return [...prev, task.id];
                      }
                      return prev.filter((id) => id !== task.id);
                    });
                  }}
                />
                <div className="task-card__content">
                  <div className="task-card__meta">
                    <span>{categoryLabels[task.category]}</span>
                  </div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                </div>
              </label>
            );
          })}
        </div>
        <div className="progress">
          <div className="progress__label">درصد آمادگی</div>
          <div className="progress__bar">
            <span style={{ width: `${completion}%` }} />
          </div>
          <div className="progress__value">{completion}%</div>
        </div>
      </section>

      <section className="panel panel--inverse">
        <header>
          <h2>گام بعدی چیست؟</h2>
          <p>
            چند ابزار و منبع که کمک می‌کند پس از روشن شدن چراغ شروع، مسیر را با
            اطمینان کامل ادامه دهید.
          </p>
        </header>
        <div className="resources">
          <article>
            <h3>قالب معرفی پروژه</h3>
            <p>فایل آماده برای Pitch کردن ایده به تیم یا سرمایه‌گذار.</p>
            <Link
              href="https://www.figma.com/community"
              target="_blank"
              rel="noreferrer"
            >
              دانلود از Figma
            </Link>
          </article>
          <article>
            <h3>راهنمای کاربران اولیه</h3>
            <p>چک‌لیست آن‌بوردینگ برای کاربران آزمایشی و جمع‌آوری بازخورد.</p>
            <Link
              href="https://www.notion.so/templates"
              target="_blank"
              rel="noreferrer"
            >
              قالب Notion
            </Link>
          </article>
          <article>
            <h3>کانال پشتیبانی</h3>
            <p>الگوی پیام‌رسانی برای هماهنگی تیم و اطلاع‌رسانی سریع.</p>
            <Link
              href="https://slack.com/intl/fa-ir"
              target="_blank"
              rel="noreferrer"
            >
              راه‌اندازی در Slack
            </Link>
          </article>
        </div>
      </section>

      <footer className="footer">
        <p>
          ساخته شده با Next.js — یک قدم جلوتر از همین حالا. با انرژی شروع کنید و
          ادامه دهید.
        </p>
      </footer>
    </main>
  );
}
