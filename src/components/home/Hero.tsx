import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

const ease = [0.21, 0.6, 0.35, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 90]);

  return (
    <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="eyebrow mb-5"
          >
            Bench-made on the Karnataka coast · Est. 2019
          </motion.p>
          <h1 className="font-display text-[2.75rem] font-medium leading-[1.05] md:text-7xl">
            {["Heirlooms,", "not furniture."].map((line, i) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {i === 1 ? (
                    <>
                      not <em className="text-brass">furniture</em>.
                    </>
                  ) : (
                    line
                  )}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-6 max-w-md text-base leading-relaxed text-ink/65 md:text-lg dark:text-bone/65"
          >
            Solid wood, unlacquered brass and honest joinery — slabs air-dried for three years,
            frames guaranteed for twenty-five. Furniture built to be inherited.
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/shop">
              <Button variant="brass" size="lg">
                Shop the catalogue <ArrowRight size={16} />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg">
                Our story
              </Button>
            </Link>
          </motion.div>
          <motion.dl
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-12 flex gap-10 border-t border-ink/10 pt-6 dark:border-bone/10"
          >
            {[
              ["25 yr", "structural warranty"],
              ["3 yr", "air-dried timber"],
              ["12k+", "homes furnished"],
            ].map(([num, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl font-semibold md:text-3xl">{num}</dt>
                <dd className="mt-1 font-ui text-[11px] uppercase tracking-[0.14em] text-ink/50 dark:text-bone/50">
                  {label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative">
          <motion.div
            style={{ y }}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease }}
            className="relative overflow-hidden rounded-[2rem]"
          >
            <img
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80"
              alt="The Kanmani sofa in a sunlit living room, oat linen against oiled teak"
              className="aspect-[4/5] w-full object-cover md:aspect-[5/6]"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-brass" aria-hidden="true" />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="absolute -left-4 bottom-8 hidden rounded-2xl border border-ink/8 bg-bone/85 p-4 shadow-xl backdrop-blur-md md:block dark:border-bone/10 dark:bg-ink/85"
          >
            <p className="font-ui text-[10px] font-bold uppercase tracking-[0.16em] text-brass">
              In frame
            </p>
            <p className="mt-1 font-display text-lg font-semibold">Kanmani Three-Seat Sofa</p>
            <p className="text-xs text-ink/55 dark:text-bone/55">
              Teak · Belgian linen · ₹1,89,000
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
