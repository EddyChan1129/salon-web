import { Copy } from "../components/language";
import type { Metadata } from "next";
import { PageHeading } from "../components/editorial";
import { salon } from "../salon";

export const metadata: Metadata = { title: "到訪及聯絡" };

const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d472510.8377434733!2d113.56094328906246!3d22.297266099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x340400f287367ffb%3A0x78cc957ef402a685!2z5aW95Yip5pmC5aSn5buI!5e0!3m2!1sen!2sca!4v1796406118115!5m2!1sen!2sca";
const directionsUrl = "https://www.google.com/maps/dir/?api=1&destination=Honytex%20Building%2C%2022%20Ashley%20Road%2C%20Tsim%20Sha%20Tsui";

export default function Access() {
  return (
    <main id="main" tabIndex={-1}>
      <PageHeading label="Access & contact"><Copy text="Visit" /> <em>{salon.name}</em></PageHeading>
      <div className="frame access-layout">
        <dl className="detail-list">
          <div>
            <dt><Copy text="Address & map" /></dt>
            <dd>
              <Copy text="4/F & 8/F, Honytex Building, 22 Ashley Road, Tsim Sha Tsui" />
              <br />
              <a href={directionsUrl}><Copy text="Get directions on Google Maps" /></a>
            </dd>
          </div>
          <div>
            <dt><Copy text="Opening hours" /></dt>
            <dd>11:00–21:00</dd>
          </div>
          <div>
            <dt><Copy text="Booking" /></dt>
            <dd><a href={salon.instagramUrl}><Copy text="DM @shiftlab.salon on Instagram" /></a></dd>
          </div>
        </dl>
        <iframe
          className="access-map"
          title={`${salon.name} · Google Maps`}
          src={mapEmbedUrl}
          width={600}
          height={450}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </main>
  );
}
