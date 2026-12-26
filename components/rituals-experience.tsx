"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice, getProduct } from "@/lib/catalog-data";
import {
  RITUAL_CATEGORIES,
  quizQuestions,
  rituals,
  type RitualCategory,
} from "@/lib/rituals-data";
import { AddToBagButton } from "./add-to-bag-button";
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  ClockIcon,
  LeafIcon,
  ShieldCheckIcon,
  SparkleIcon,
} from "./ui";

type CategoryFilter = RitualCategory | "all";

export function RitualsExperience() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [activeId, setActiveId] = useState(rituals[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const detailRef = useRef<HTMLDivElement>(null);

  const visibleRituals = useMemo(
    () =>
      category === "all"
        ? rituals
        : rituals.filter((ritual) => ritual.category === category),
    [category],
  );

  const active =
    visibleRituals.find((ritual) => ritual.id === activeId) ??
    visibleRituals[0] ??
    rituals[0];

  /* Support deep links like /rituals#golden-care from the home page. */
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return;
      const match = rituals.find((ritual) => ritual.id === hash);
      if (!match) return;
      setCategory("all");
      setActiveId(match.id);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const handleCategory = (value: CategoryFilter) => {
    setCategory(value);
    const nextList =
      value === "all"
        ? rituals
        : rituals.filter((ritual) => ritual.category === value);
    if (!nextList.some((ritual) => ritual.id === activeId) && nextList[0]) {
      setActiveId(nextList[0].id);
    }
  };

  const quizResult = useMemo(() => {
    if (quizQuestions.some((question) => !answers[question.id])) return null;
    const scores: Record<string, number> = {};
    quizQuestions.forEach((question) => {
      const chosen = question.options.find(
        (option) => option.value === answers[question.id],
      );
      if (!chosen) return;
      Object.entries(chosen.scores).forEach(([ritualId, points]) => {
        scores[ritualId] = (scores[ritualId] ?? 0) + points;
      });
    });
    const winner = [...rituals].sort(
      (a, b) => (scores[b.id] ?? 0) - (scores[a.id] ?? 0),
    )[0];
    return winner ?? null;
  }, [answers]);

  const answeredCount = Object.keys(answers).length;
  const quizComplete = quizResult !== null;

  const showRecommendedRitual = () => {
    if (!quizResult) return;
    setCategory("all");
    setActiveId(quizResult.id);
    window.requestAnimationFrame(() => {
      detailRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const shopProducts = active.productSlugs
    .map((slug) => getProduct(slug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <section
      className="ritual-explorer"
      id="explorer"
      aria-labelledby="explorer-heading"
    >
      <div className="container-r">
        <div className="sec-head" data-reveal>
          <div>
            <p className="eyebrow">
              <SparkleIcon className="eyebrow-icon" />
              Find your ritual
            </p>
            <h2 id="explorer-heading" className="section-title">
              A cup for every <em>kind of day.</em>
            </h2>
          </div>
          <p className="sec-sub">
            Pick a moment, pick a flavour, and we&apos;ll show you exactly how
            to make it with the spices already on your shelf. Every recipe takes
            under ten minutes.
          </p>
        </div>

        <div className="ritual-filter" role="group" aria-label="Filter rituals by need">
          {RITUAL_CATEGORIES.map((option) => {
            const isActive = category === option.value;
            return (
              <button
                key={option.value}
                type="button"
                className={`chip ${isActive ? "is-active" : ""}`}
                aria-pressed={isActive}
                onClick={() => handleCategory(option.value)}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="ritual-layout">
          <div
            className="ritual-list"
            role="tablist"
            aria-label="Rasvira rituals"
            aria-orientation="vertical"
          >
            {visibleRituals.map((ritual, index) => {
              const isActive = ritual.id === active.id;
              return (
                <button
                  key={ritual.id}
                  type="button"
                  role="tab"
                  id={ritual.id}
                  aria-selected={isActive}
                  aria-controls="ritual-detail"
                  className={`ritual-option ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveId(ritual.id)}
                >
                  <span className="ritual-option-num">
                    0{index + 1}
                  </span>
                  <span className="ritual-option-copy">
                    <small>{ritual.category}</small>
                    <strong>{ritual.name}</strong>
                    <span>
                      {ritual.shortCategory} · {ritual.time}
                    </span>
                  </span>
                  <ArrowRight className="ritual-option-arrow" aria-hidden="true" />
                </button>
              );
            })}

            {visibleRituals.length === 0 ? (
              <p className="ritual-list-empty">
                No rituals in this shelf yet — try &ldquo;All rituals&rdquo;.
              </p>
            ) : null}

            <p className="ritual-list-note">
              <LeafIcon aria-hidden="true" />
              Made from familiar kitchen spices — not medicines or supplements.
            </p>
          </div>

          <div
            className="ritual-detail"
            id="ritual-detail"
            role="tabpanel"
            aria-labelledby={active.id}
            ref={detailRef}
            key={active.id}
          >
            <div className="ritual-detail-art">
              <Image
                src={active.image}
                alt={active.imageAlt}
                fill
                sizes="(max-width: 899px) 92vw, 26vw"
                className="object-cover"
              />
              <span className="ritual-detail-time">
                <ClockIcon aria-hidden="true" />
                {active.time} · {active.serves}
              </span>
            </div>

            <div className="ritual-detail-body">
              <p className="ritual-detail-cat">{active.category}</p>
              <h3>{active.name}</h3>
              <p className="ritual-detail-intro">{active.intro}</p>

              <div className="ritual-recipe">
                <h4>{active.recipeTitle}</h4>
                <div className="ritual-recipe-grid">
                  <div>
                    <h5>You&apos;ll need</h5>
                    <ul>
                      {active.ingredients.map((ingredient) => (
                        <li key={ingredient}>{ingredient}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5>How to make it</h5>
                    <ol>
                      {active.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>

              <p className="ritual-note">
                <ShieldCheckIcon aria-hidden="true" />
                <span>{active.note}</span>
              </p>

              <div className="ritual-shop">
                <h5>Shop this ritual</h5>
                <div className="ritual-shop-list">
                  {shopProducts.map((product) => (
                    <div className="ritual-prod" key={product.id}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="ritual-prod-thumb"
                        aria-label={`View ${product.name}`}
                      >
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </Link>
                      <span className="ritual-prod-copy">
                        <Link href={`/products/${product.slug}`}>
                          {product.name}
                        </Link>
                        <small>
                          {formatPrice(product.price)} · {product.weight}
                        </small>
                      </span>
                      <AddToBagButton
                        productId={product.id}
                        label="Add"
                        addedLabel="Added"
                        icon="plus"
                        className="ritual-prod-add"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ------------------------------- Quiz ------------------------------ */}
        <div className="ritual-quiz" id="quiz">
          <div className="ritual-quiz-head" data-reveal>
            <p className="eyebrow eyebrow-on-dark">
              <SparkleIcon className="eyebrow-icon" />
              Three little questions
            </p>
            <h3 id="quiz-heading" className="section-title">
              Which ritual suits <em>your day?</em>
            </h3>
            <p className="ritual-quiz-lede">
              Answer honestly — there are no wrong cups. We&apos;ll match your
              mood to one of our five rituals.
            </p>
          </div>

          <div className="ritual-quiz-body">
            <div className="quiz-questions">
              {quizQuestions.map((question, questionIndex) => (
                <fieldset className="quiz-q" key={question.id}>
                  <legend>
                    <span>0{questionIndex + 1}</span>
                    {question.question}
                  </legend>
                  <div className="quiz-options">
                    {question.options.map((option) => {
                      const isPicked = answers[question.id] === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          className={`quiz-option ${isPicked ? "is-picked" : ""}`}
                          aria-pressed={isPicked}
                          onClick={() =>
                            setAnswers((previous) => ({
                              ...previous,
                              [question.id]: option.value,
                            }))
                          }
                        >
                          <span className="quiz-option-mark" aria-hidden="true">
                            {isPicked ? <CheckIcon /> : null}
                          </span>
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>

            <div className={`quiz-result ${quizComplete ? "is-ready" : ""}`} aria-live="polite">
              {quizResult ? (
                <>
                  <span className="quiz-result-kicker">
                    <SparkleIcon aria-hidden="true" />
                    Your ritual match
                  </span>
                  <h4>{quizResult.name}</h4>
                  <p>{quizResult.intro}</p>
                  <div className="quiz-result-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={showRecommendedRitual}
                    >
                      Open this ritual
                      <ArrowRight className="btn-icon arrow-icon" />
                    </button>
                    <button
                      type="button"
                      className="quiz-retake"
                      onClick={() => setAnswers({})}
                    >
                      Start over
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span className="quiz-result-mark" aria-hidden="true">
                    <SparkleIcon />
                  </span>
                  <h4>
                    {answeredCount === 0
                      ? "Your match appears here."
                      : `${answeredCount} of ${quizQuestions.length} answered`}
                  </h4>
                  <p>
                    Pick one answer for each question and we&apos;ll find the
                    ritual that fits your moment.
                  </p>
                  <div className="quiz-progress" aria-hidden="true">
                    {quizQuestions.map((question) => (
                      <span
                        key={question.id}
                        className={answers[question.id] ? "is-on" : ""}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="ritual-explorer-foot">
          <p>
            Our rituals are familiar kitchen preparations meant to bring warmth
            and comfort to your day. They are not medical treatments.
          </p>
          <Link href="/journal" className="section-link">
            Read the ritual notes
            <ArrowUpRight className="arrow-icon" />
          </Link>
        </div>
      </div>
    </section>
  );
}
