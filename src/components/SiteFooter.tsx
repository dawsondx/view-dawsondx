import Image from "next/image";
import { beian, contactRows, resources, siteConfig } from "@/data/personal";
import { Eyebrow, Logo, ActionLink } from "./common/Studio";
import { VisitCounter } from "./common/VisitCounter";
import { CopyWechat } from "./common/CopyWechat";

const contactCodes = [{ name: "微信", qr: resources.collaborate.wechatQr }, ...resources.channels];

export function SiteFooter() {
  return (
    <footer className="night" id="contact">
      <div className="wrap">
        <div className="bottom">
          <div>
            <Eyebrow>GET IN TOUCH</Eyebrow>
            <h2>和我聊聊</h2>
            <p>{resources.collaborate.description}</p>
            <div className="choice">
              <CopyWechat />
              <ActionLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</ActionLink>
            </div>
            <div className="social">
              {contactRows
                .filter((row) => row.href.startsWith("https://"))
                .map((row) => (
                  <ActionLink key={row.key} href={row.href}>
                    {row.key}
                  </ActionLink>
                ))}
            </div>
          </div>
          <div className="connect" id="collaborate" role="group" aria-label="扫码联系或关注">
            {contactCodes.map(({ name, qr }) => (
              <a
                key={name}
                href={qr}
                target="_blank"
                rel="noreferrer"
                aria-label={`查看${name}二维码大图（新窗口）`}
              >
                <Image alt={name + "二维码"} src={qr} width={156} height={156} />
                <span>{name}</span>
              </a>
            ))}
          </div>
        </div>
        <div className="end">
          <Logo />
          <small>
            © 2026 · {siteConfig.title} · {siteConfig.location}
          </small>
          <VisitCounter />
          <a href="#top">回到顶部 ↑</a>
        </div>
        <div className="legal">
          <a href={beian.icpUrl} target="_blank" rel="noreferrer">
            {beian.icp}
          </a>
          <a href={beian.policeUrl} target="_blank" rel="noreferrer">
            <Image src="/beian.png" alt="" width={18} height={20} />
            {beian.police}
          </a>
        </div>
      </div>
    </footer>
  );
}
