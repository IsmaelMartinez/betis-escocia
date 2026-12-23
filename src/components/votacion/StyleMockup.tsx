import s from "./mockups.module.css";
import Thistle from "@/components/Thistle";
import { TARTAN_BG } from "@/lib/votacion/tartan";

/** Phone sketch of one proposed style, with sample fixtures. Decorative. */
export default function StyleMockup({ id }: { id: string }) {
  switch (id) {
    case "partido":
      return (
        <div className={`${s.phone} ${s.partido}`} aria-hidden="true">
          <div className={`${s.top} ${s.display}`}>
            <span className={s.logo} />
            <span>PEÑA BÉTICA ESCOCESA</span>
          </div>
          <div className={s.hero}>
            <div className={`${s.lbl} ${s.display}`}>PRÓXIMO PARTIDO</div>
            <div className={`${s.time} ${s.display}`}>SÁB 20:00</div>
            <div className={s.tz}>hora de Edimburgo</div>
            <div className={`${s.match} ${s.display}`}>
              Betis <span className={s.vs}>vs</span> Sevilla
            </div>
            <div className={s.place}>Polwarth Tavern · EH11 1HR</div>
            <div className={`${s.btns} ${s.display}`}>
              <span className={`${s.btn} ${s.gold}`}>Cómo llegar</span>
              <span className={`${s.btn} ${s.ghost}`}>Compartir</span>
            </div>
            <div className={s.list}>
              <div>JUE 21:00 · Betis – Lazio</div>
              <div>DOM 15:15 · Getafe – Betis</div>
              <div>SÁB 17:30 · Betis – Girona</div>
            </div>
          </div>
          <div className={`${s.tabs} ${s.display}`}>
            <span className={s.on}>Partidos</span>
            <span>Tabla</span>
            <span>La Peña</span>
          </div>
        </div>
      );
    case "limpio":
      return (
        <div className={`${s.phone} ${s.limpio}`} aria-hidden="true">
          <div className={s.stripes} />
          <div className={`${s.nav} ${s.display}`}>
            <span>PEÑA BÉTICA</span>
            <span>MENÚ</span>
          </div>
          <div className={s.body}>
            <div className={`${s.h} ${s.display}`}>
              La peña del Betis en Edimburgo
            </div>
            <p className={s.p}>
              Vemos todos los partidos en el Polwarth Tavern. Sin cuotas, sin
              reservas, niños bienvenidos.
            </p>
            <div className={s.card}>
              <span className={`${s.small} ${s.display}`}>PRÓXIMO PARTIDO</span>
              <span className={`${s.b} ${s.display}`}>Betis – Sevilla</span>
              <span>Sáb 20:00 · Polwarth Tavern</span>
            </div>
            <div>
              <div className={s.row}>
                <span>4</span>
                <span>Villarreal</span>
                <span>31</span>
              </div>
              <div className={`${s.row} ${s.hl}`}>
                <span>5</span>
                <span>Real Betis</span>
                <span>29</span>
              </div>
              <div className={s.row}>
                <span>6</span>
                <span>Athletic</span>
                <span>27</span>
              </div>
            </div>
            <span className={`${s.cta} ${s.display}`}>Ven al próximo</span>
          </div>
        </div>
      );
    case "album":
      return (
        <div className={`${s.phone} ${s.album}`} aria-hidden="true">
          <div className={s.head}>
            <div className={`${s.h} ${s.display}`}>
              Más de 15 años de Betis en Edimburgo
            </div>
            <div className={s.hand}>¡ven a conocernos!</div>
          </div>
          <div className={s.pols}>
            <div className={`${s.pol} ${s.p1}`}>
              <div className={s.img} />
              <span className={s.cap}>Copa 2022</span>
            </div>
            <div className={`${s.pol} ${s.p2}`}>
              <div className={s.img} />
              <span className={s.cap}>Polwarth</span>
            </div>
            <div className={`${s.pol} ${s.p3}`}>
              <div className={s.img} />
              <span className={s.cap}>Derbi</span>
            </div>
          </div>
          <div className={s.quote}>
            <b>Tu historia aquí</b>
            Cuéntanos cómo llegaste a la peña y la publicamos.
          </div>
          <div className={s.mini}>Próximo: Betis – Sevilla · Sáb 20:00</div>
        </div>
      );
    case "renovada":
      return (
        <div className={`${s.phone} ${s.renovada}`} aria-hidden="true">
          <div className={`${s.nav} ${s.display}`}>
            <span className={s.logo} />
            <span>PEÑA BÉTICA ESCOCESA</span>
            <span className={s.m}>MENÚ</span>
          </div>
          <div className={s.hero}>
            <span className={s.pill}>Polwarth Tavern · Edimburgo</span>
            <div className={`${s.h} ${s.display}`}>
              No busques más que no hay
            </div>
            <div className={s.tagline}>
              ¡Ven a ver los partidos con nosotros!
            </div>
            <span className={`${s.cta} ${s.display}`}>Únete a la familia</span>
          </div>
          <div className={s.sec}>
            <div className={`${s.h5} ${s.display}`}>Próximo partido</div>
            <div className={s.rule} />
            <div className={s.match}>
              <span className={s.small}>LaLiga · Sáb 20:00 (Edimburgo)</span>
              <span className={`${s.b} ${s.display}`}>Betis – Sevilla</span>
            </div>
            <div className={s.pos}>
              <span>Clasificación</span>
              <b className={s.display}>5º</b>
            </div>
          </div>
          <div className={s.foot}>Facebook · Instagram · X · YouTube</div>
        </div>
      );
    case "tartan":
      return (
        <div className={`${s.phone} ${s.tartanStyle}`} aria-hidden="true">
          <div className={`${s.nav} ${s.display}`}>
            <span className={s.logo} />
            <span>PEÑA BÉTICA ESCOCESA</span>
          </div>
          <div className={s.hero} style={{ background: TARTAN_BG }}>
            <div className={s.heroCard}>
              <div className={`${s.h} ${s.display}`}>Béticos en Escocia</div>
              <div className={s.tagline}>No busques más que no hay</div>
            </div>
          </div>
          <div className={s.body}>
            <div className={s.card}>
              <span className={`${s.label} ${s.display}`}>PRÓXIMO PARTIDO</span>
              <span className={`${s.b} ${s.display}`}>Betis – Sevilla</span>
              <span className={s.small}>Sáb 20:00 · Polwarth Tavern</span>
            </div>
            <div className={`${s.chips} ${s.display}`}>
              <span className={`${s.chip} ${s.green}`}>Partidos</span>
              <span className={`${s.chip} ${s.blue}`}>La Peña</span>
              <span className={`${s.chip} ${s.purple}`}>Historia</span>
            </div>
            <div className={s.thistleRow}>
              <Thistle className={s.thistle} />
              Desde 2010 en Edimburgo
            </div>
          </div>
          <div className={s.foot}>No busques más que no hay</div>
        </div>
      );
    default:
      return null;
  }
}
