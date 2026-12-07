'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { catLabel, getDict, localePath, type Locale } from '@/lib/i18n';

const CAT_KEYS = ['gis-agri', 'software', 'cadastre', 'forestry'];

export interface ExplorerProject {
  id: string;
  title: string;
  cat: string;
  year: string | number;
  period: string;
  org: string;
  desc: string;
  img: string;
}

export function ProjectsExplorerClient({ projects, locale }: { projects: ExplorerProject[]; locale: Locale }) {
  const d = getDict(locale).explorer;
  const [filter, setFilter] = useState('all');
  const [status, setStatus] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const peekRef = useRef<HTMLDivElement>(null);
  const peekImgRef = useRef<HTMLImageElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dImageRef = useRef<HTMLImageElement>(null);
  const dMetaRef = useRef<HTMLParagraphElement>(null);
  const dTitleRef = useRef<HTMLHeadingElement>(null);
  const dDescRef = useRef<HTMLParagraphElement>(null);

  const visibleProjects = projects.filter((p) => filter === 'all' || p.cat === filter);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('filter');
    if (initial && (initial === 'all' || CAT_KEYS.includes(initial))) setFilter(initial);
  }, []);

  const applyFilter = (next: string, announce = true) => {
    setFilter(next);
    if (announce) {
      const count = projects.filter((p) => next === 'all' || p.cat === next).length;
      setStatus(`${count} ${d.projectsShown}`);
    }
    const url = new URL(window.location.href);
    if (next === 'all') url.searchParams.delete('filter');
    else url.searchParams.set('filter', next);
    history.replaceState(null, '', url);
  };

  const openProject = (project: ExplorerProject) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dImageRef.current) {
      dImageRef.current.src = project.img + '.jpg';
      dImageRef.current.alt = project.title;
    }
    if (dMetaRef.current) {
      dMetaRef.current.textContent = [catLabel(project.cat, locale), project.period, project.org].filter(Boolean).join(' · ');
    }
    if (dTitleRef.current) dTitleRef.current.textContent = project.title;
    if (dDescRef.current) {
      dDescRef.current.textContent = project.desc || d.fallbackDesc;
    }
    dialog.showModal();
  };

  useEffect(() => {
    const list = listRef.current;
    const peek = peekRef.current;
    const peekImg = peekImgRef.current;
    if (!list || !peek || !peekImg) return;

    const dialog = dialogRef.current;
    const onDialogClick = (e: MouseEvent) => {
      if (e.target === dialog) dialog?.close();
    };
    dialog?.addEventListener('click', onDialogClick);

    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return () => dialog?.removeEventListener('click', onDialogClick);
    }

    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let raf: number | null = null;
    const tick = () => {
      px += (tx - px) * 0.18;
      py += (ty - py) * 0.18;
      peek.style.transform = 'translate3d(' + (px - 150) + 'px,' + (py - 112) + 'px,0)';
      if (peek.classList.contains('is-visible')) raf = requestAnimationFrame(tick);
      else raf = null;
    };
    const onMouseOver = (e: MouseEvent) => {
      const row = (e.target as HTMLElement).closest<HTMLElement>('.proj-row');
      if (!row || row.hidden) return;
      const slug = row.dataset.slug;
      const project = projects.find((p) => p.id === slug);
      if (!project) return;
      const src = project.img + '.jpg';
      if (peekImg.getAttribute('src') !== src) {
        peekImg.src = src;
        peekImg.alt = '';
      }
      peek.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMouseMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const onMouseLeave = () => peek.classList.remove('is-visible');

    list.addEventListener('mouseover', onMouseOver);
    list.addEventListener('mousemove', onMouseMove);
    list.addEventListener('mouseleave', onMouseLeave);
    return () => {
      list.removeEventListener('mouseover', onMouseOver);
      list.removeEventListener('mousemove', onMouseMove);
      list.removeEventListener('mouseleave', onMouseLeave);
      dialog?.removeEventListener('click', onDialogClick);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [projects, filter]);

  return (
    <>
      <div className="proj-toolbar">
        <div className="filters" role="group" aria-label={d.filterLabel}>
          <button
            type="button"
            className={filter === 'all' ? 'is-active' : undefined}
            data-filter="all"
            aria-pressed={filter === 'all'}
            onClick={() => applyFilter('all')}
          >
            {d.all}
          </button>
          {CAT_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={filter === key ? 'is-active' : undefined}
              data-filter={key}
              aria-pressed={filter === key}
              onClick={() => applyFilter(key)}
            >
              {catLabel(key, locale)}
            </button>
          ))}
        </div>
        <p className="mono proj-count">
          <span id="proj-count">{visibleProjects.length}</span> {d.projectsWord}
        </p>
      </div>
      <p className="visually-hidden" id="proj-status" aria-live="polite">
        {status}
      </p>

      <noscript>
        <p className="proj-empty">
          {d.noscriptPrefix} <a href={localePath(locale, '/services')}>{d.services}</a>{' '}
          {locale === 'sq' ? 'ose' : 'or'} <a href={localePath(locale, '/contact')}>{d.contact}</a> {d.noscriptSuffix}
        </p>
      </noscript>

      <div className="proj-list" id="proj-list" key={filter} ref={listRef}>
        {visibleProjects.map((p) => (
          <button
            key={p.id}
            type="button"
            className="proj-row"
            data-cat={p.cat}
            data-slug={p.id}
            style={{ animationDelay: `${Math.min(projects.indexOf(p), 10) * 30}ms` }}
            aria-label={d.openPrefix + p.title}
            onClick={() => openProject(p)}
          >
            <span className="mono proj-row__index">{String(projects.indexOf(p) + 1).padStart(2, '0')}</span>
            <span className="proj-row__title">{p.title}</span>
            <span className="proj-row__cat">{catLabel(p.cat, locale)}</span>
            <span className="mono proj-row__year">{p.period || p.year}</span>
            <span className="proj-row__arrow" aria-hidden="true">
              →
            </span>
          </button>
        ))}
      </div>
      <div className="proj-peek" id="proj-peek" aria-hidden="true" ref={peekRef}>
        <img src="" alt="" ref={peekImgRef} />
      </div>

      <dialog className="proj-dialog" id="project-dialog" aria-labelledby="dialog-title" ref={dialogRef}>
        <img className="proj-dialog__image" id="dialog-image" src="" alt="" ref={dImageRef} />
        <div className="proj-dialog__body">
          <p className="mono proj-dialog__meta" id="dialog-meta" ref={dMetaRef}></p>
          <h2 id="dialog-title" ref={dTitleRef}>
            {locale === 'sq' ? 'Projekti' : 'Project'}
          </h2>
          <p className="muted" id="dialog-desc" ref={dDescRef}></p>
          <p>
            <Link className="link-arrow" href={localePath(locale, '/contact')}>
              {d.ask}
            </Link>
          </p>
        </div>
        <button
          className="proj-dialog__close"
          type="button"
          data-dialog-close
          autoFocus
          aria-label={d.close}
          onClick={() => dialogRef.current?.close()}
        >
          ✕
        </button>
      </dialog>
    </>
  );
}
