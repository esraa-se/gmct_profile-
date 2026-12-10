'use client';

import Link from '../../components/LocalizedLink';
import LegalDocumentShell from '../../components/LegalDocumentShell';
import { PRIVACY_GLANCE, PRIVACY_TOC } from '../../lib/privacyData';
import { useLanguage } from '../../components/LanguageProvider';

export default function PrivacyPolicyPage() {
  const { isEn } = useLanguage();

  const glanceItems = PRIVACY_GLANCE.map((g) => ({
    ...g,
    title: isEn ? g.titleEn : g.title,
    desc: isEn ? g.descEn : g.desc,
  }));

  const tocItems = PRIVACY_TOC.map((t) => ({
    ...t,
    title: isEn ? t.titleEn : t.title,
  }));

  return (
    <LegalDocumentShell
      badge={isEn ? 'Transparency & Data Protection' : 'الشفافية وحماية البيانات'}
      titleStart={isEn ? 'Privacy' : 'سياسة'}
      titleAccent={isEn ? 'Policy' : 'الخصوصية'}
      lead={
        isEn
          ? 'GMC Technology Team is committed to protecting the privacy and security of user and client data across our websites, educational platforms, and mobile apps.'
          : 'تلتزم GMC Technology Team بحماية خصوصية وأمان بيانات المستخدمين والعملاء. توضح هذه السياسة بشفافية كيفية جمع معلوماتك واستخدامها وحمايتها عند التفاعل مع مواقعنا الإلكترونية، أو منصاتنا التعليمية، أو تطبيقات الهواتف الذكية التابعة لنا.'
      }
      updatedLabel={isEn ? 'Last updated: October 2026' : 'آخر تحديث: أكتوبر 2026'}
      tocTitle={isEn ? 'Policy Sections' : 'محتويات السياسة'}
      glanceItems={glanceItems}
      tocItems={tocItems}
      footerEyebrow={isEn ? 'Privacy & Security First' : 'الخصوصية والأمان أولًا'}
      footerTitle={isEn ? 'Ready to Start Your Project?' : 'تريد بدء مشروعك معنا؟'}
      footerSubtitle={
        isEn
          ? 'Our team is available to answer any technical or data privacy inquiry.'
          : 'فريقنا جاهز للإجابة عن أي استفسارات تقنية أو قانونية تخص مشروعك.'
      }
    >
      {isEn ? (
        <>
          <section className="pp-sec" id="s1">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">1</span><h2>Scope &amp; Who We Are</h2></div>
            <div className="pp-sec-b">
              <p>This Privacy Policy governs all services provided by GMC Technology Team (&ldquo;we&rdquo;, &ldquo;us&rdquo;), including gmct.dev, our LMS platforms, and Android &amp; iOS mobile applications.</p>
              <p>By accessing or registering on our services, you confirm that you have read and understood this policy. If you do not agree, please discontinue use.</p>
            </div>
          </section>

          <section className="pp-sec" id="s2">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">2</span><h2>Information We Collect</h2></div>
            <div className="pp-sec-b">
              <p>We collect only the information needed to deliver and maintain our services:</p>
              <ul className="pp-list">
                <li><strong>Personal details:</strong> Full name, email address, phone number, and profile data upon registration.</li>
                <li><strong>Educational data:</strong> Course progress, exam scores, and lesson views inside educational platforms.</li>
                <li><strong>Technical diagnostics:</strong> IP address, device model, OS version, unique device IDs, and crash logs.</li>
                <li><strong>Communications:</strong> Support inquiries and messages you send to our team.</li>
                <li><strong>Payments:</strong> Processed securely via verified payment gateways; full card numbers are never stored on our servers.</li>
              </ul>
              <div className="pp-note"><strong>Device Permissions:</strong> Apps may request network, notifications, or storage access strictly for active features and can be revoked anytime in device settings.</div>
            </div>
          </section>

          <section className="pp-sec" id="s3">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">3</span><h2>How We Use Information</h2></div>
            <div className="pp-sec-b">
              <ul className="pp-list">
                <li>Operate, deliver, and improve software services and educational portals.</li>
                <li>Manage accounts and provide timely customer &amp; technical support.</li>
                <li>Send security updates, account alerts, and essential service notifications.</li>
                <li>Diagnose crashes and improve stability across devices.</li>
                <li>Prevent fraud, piracy, and unauthorized access, and comply with legal obligations.</li>
              </ul>
            </div>
          </section>

          <section className="pp-sec" id="s4">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">4</span><h2>Legal Basis for Processing</h2></div>
            <div className="pp-sec-b">
              <p>We process personal data based on your explicit consent, performance of requested service contracts, legitimate security &amp; operational interests, and legal compliance.</p>
            </div>
          </section>

          <section className="pp-sec" id="s5">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">5</span><h2>Student &amp; Minor Privacy</h2></div>
            <div className="pp-sec-b">
              <ul className="pp-list">
                <li>We collect only the minimum student information strictly required for learning.</li>
                <li>Student data is never used for commercial advertising or marketing.</li>
              </ul>
              <div className="pp-note pp-note--ok"><strong>For Parents &amp; Guardians:</strong> You may request review, correction, or deletion of your child&apos;s records anytime at <a href="mailto:contact@gmct.dev" dir="ltr">contact@gmct.dev</a>.</div>
            </div>
          </section>

          <section className="pp-sec" id="s6">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">6</span><h2>Third-Party Sharing</h2></div>
            <div className="pp-sec-b">
              <p>We never sell or rent personal data. Essential technical processing may rely on trusted infrastructure providers (such as Firebase, Google Analytics, cloud hosting, and payment gateways) bound by strict confidentiality.</p>
            </div>
          </section>

          <section className="pp-sec" id="s7">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">7</span><h2>International Data Transfers</h2></div>
            <div className="pp-sec-b">
              <p>Data may be hosted on secure cloud infrastructure outside your country of residence with providers meeting recognized security standards.</p>
            </div>
          </section>

          <section className="pp-sec" id="s8">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">8</span><h2>Information Security</h2></div>
            <div className="pp-sec-b">
              <p>We implement technical and organizational safeguards including SSL/TLS encryption in transit and hardened server storage.</p>
              <div className="pp-note pp-note--warn"><strong>Security Reminder:</strong> Never share your password and report suspected unauthorized access right away.</div>
            </div>
          </section>

          <section className="pp-sec" id="s9">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">9</span><h2>Cookies &amp; Tracking</h2></div>
            <div className="pp-sec-b">
              <p>Essential cookies maintain authentication and session state; optional preference and analytics cookies can be managed in your browser settings.</p>
            </div>
          </section>

          <section className="pp-sec" id="s10">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">10</span><h2>Notifications &amp; Emails</h2></div>
            <div className="pp-sec-b">
              <p>We send operational and security alerts needed for active accounts; optional notifications can be muted from app or device settings.</p>
            </div>
          </section>

          <section className="pp-sec" id="s11">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">11</span><h2>Data Retention</h2></div>
            <div className="pp-sec-b">
              <p>Personal data is retained only as long as necessary to provide requested services or satisfy legal requirements, then deleted or anonymized.</p>
            </div>
          </section>

          <section className="pp-sec" id="s12">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">12</span><h2>Your Rights</h2></div>
            <div className="pp-sec-b">
              <p>You have the right to request access, correction, restriction, consent withdrawal, or deletion of your data via <a href="mailto:contact@gmct.dev" dir="ltr">contact@gmct.dev</a>.</p>
            </div>
          </section>

          <section className="pp-sec" id="s13">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">13</span><h2>Account &amp; Data Deletion</h2></div>
            <div className="pp-sec-b">
              <p>Request permanent account deletion directly inside supported apps or by emailing <a href="mailto:contact@gmct.dev" dir="ltr">contact@gmct.dev</a> with subject &ldquo;Account Deletion Request&rdquo;. Verified requests are completed within 30 days.</p>
            </div>
          </section>

          <section className="pp-sec" id="s14">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">14</span><h2>External Links</h2></div>
            <div className="pp-sec-b">
              <p>Our platforms may link to third-party sites we do not operate; please review their privacy policies separately.</p>
            </div>
          </section>

          <section className="pp-sec" id="s15">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">15</span><h2>Policy Updates</h2></div>
            <div className="pp-sec-b">
              <p>We may revise this policy periodically and update the &ldquo;Last updated&rdquo; date above. Continued service usage indicates acceptance.</p>
            </div>
          </section>

          <section className="pp-sec" id="s16">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">16</span><h2>Governing Law</h2></div>
            <div className="pp-sec-b">
              <p>This policy is governed by the applicable laws of the Arab Republic of Egypt, including Personal Data Protection Law No. 151 of 2020.</p>
            </div>
          </section>

          <section className="pp-sec" id="s17">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">17</span><h2>Contact Us</h2></div>
            <div className="pp-sec-b">
              <div className="pp-contact-box">
                <div>
                  <h3>Questions about your privacy?</h3>
                  <p>Reach GMC Technology support to exercise your data rights or clarify any detail.</p>
                </div>
                <div className="pp-contact-actions">
                  <a className="btn btn-primary" href="mailto:contact@gmct.dev" dir="ltr">contact@gmct.dev</a>
                  <Link className="btn btn-outline" href="/contact">Contact Page</Link>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          <section className="pp-sec" id="s1">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">1</span><h2>نطاق السياسة ومن نحن</h2></div>
            <div className="pp-sec-b">
              <p>تسري سياسة الخصوصية هذه على جميع الخدمات التي تقدمها GMC Technology Team («نحن» أو «الفريق»)، وتشمل موقعنا الإلكتروني gmct.dev، والمنصات التعليمية، وتطبيقات الهواتف الذكية على نظامي Android وiOS، وأي خدمات رقمية أخرى نطلقها وتشير إلى هذه السياسة.</p>
              <p>باستخدامك لخدماتنا أو تسجيلك فيها، فإنك تقر بأنك قرأت هذه السياسة وفهمتها. وإذا كنت لا توافق على أي بند منها، فيُرجى التوقف عن استخدام الخدمات.</p>
            </div>
          </section>

          <section className="pp-sec" id="s2">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">2</span><h2>المعلومات التي نجمعها</h2></div>
            <div className="pp-sec-b">
              <p>نجمع ونعالج البيانات التالية لتقديم خدماتنا بأعلى كفاءة، ونقتصر على ما نحتاجه فعلًا:</p>
              <ul className="pp-list">
                <li><strong>البيانات الشخصية:</strong> الاسم الكامل، والبريد الإلكتروني، ورقم الهاتف، ومعلومات الحساب الشخصي عند التسجيل.</li>
                <li><strong>البيانات التعليمية:</strong> بيانات التقدم الدراسي، ودرجات الاختبارات، ومشاهدات المحتوى داخل منصاتنا التعليمية.</li>
                <li><strong>البيانات التقنية وتحديد الهوية:</strong> عنوان بروتوكول الإنترنت (IP)، ونوع الجهاز، ونظام التشغيل، والمعرّفات الفريدة للأجهزة المحمولة، وبيانات الأعطال والتحليلات (Crash Logs).</li>
                <li><strong>بيانات التواصل:</strong> المراسلات التي ترسلها إلينا عند طلب الدعم الفني أو الاستفسار.</li>
                <li><strong>بيانات الدفع (إن وُجدت خدمات مدفوعة):</strong> تُعالج المدفوعات عبر بوابات دفع موثوقة، ولا تُخزَّن بيانات البطاقة المصرفية الكاملة على خوادمنا.</li>
              </ul>
              <div className="pp-note"><strong>أذونات الجهاز:</strong> قد تطلب بعض تطبيقاتنا أذونات مثل الإشعارات أو الاتصال بالإنترنت أو الوصول إلى التخزين. لا نطلب إلا ما يلزم لعمل الميزة المعنية، ويمكنك إدارة هذه الأذونات أو سحبها في أي وقت من إعدادات جهازك.</div>
            </div>
          </section>

          <section className="pp-sec" id="s3">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">3</span><h2>كيفية استخدام المعلومات</h2></div>
            <div className="pp-sec-b">
              <p>نستخدم البيانات التي نجمعها للأغراض التالية:</p>
              <ul className="pp-list">
                <li>توفير وتطوير وتشغيل خدماتنا التقنية والمنصات التعليمية بفعالية.</li>
                <li>إدارة حسابات المستخدمين وتقديم الدعم الفني وخدمة العملاء.</li>
                <li>إرسال التحديثات الأمنية والإشعارات الإدارية وتنبيهات الخدمات الهامة.</li>
                <li>تحسين أداء التطبيقات والمواقع بناءً على سلوك الاستخدام وتحليل الأخطاء التقنية.</li>
                <li>حماية الخدمات والمستخدمين من الاحتيال وإساءة الاستخدام والأنشطة غير المشروعة.</li>
                <li>الامتثال للالتزامات القانونية والتنظيمية المعمول بها.</li>
              </ul>
            </div>
          </section>

          <section className="pp-sec" id="s4">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">4</span><h2>أسس معالجة البيانات</h2></div>
            <div className="pp-sec-b">
              <p>نعالج بياناتك الشخصية استنادًا إلى واحد أو أكثر من الأسس التالية:</p>
              <ul className="pp-list">
                <li><strong>موافقتك:</strong> عند تسجيلك أو منحك إذنًا لميزة معينة، ويمكنك سحبها في أي وقت.</li>
                <li><strong>تنفيذ الخدمة:</strong> عندما تكون المعالجة لازمة لتقديم الخدمة التي طلبتها، كإنشاء حساب ومتابعة تقدمك الدراسي.</li>
                <li><strong>المصلحة المشروعة:</strong> كتأمين خدماتنا وتحسينها ومنع إساءة استخدامها، دون الإضرار بحقوقك وحرياتك.</li>
                <li><strong>الالتزام القانوني:</strong> عندما تستوجب الأنظمة المعمول بها معالجة بيانات معينة أو الاحتفاظ بها.</li>
              </ul>
              <p>يمكنك سحب موافقتك في أي وقت وفق ما هو موضح في البند 12.</p>
            </div>
          </section>

          <section className="pp-sec" id="s5">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">5</span><h2>حماية بيانات الطلاب والقُصّر</h2></div>
            <div className="pp-sec-b">
              <p>نظرًا لطبيعة خدماتنا التي تشمل منصات تعليمية، نولي حماية خصوصية الأطفال والقُصّر أهمية قصوى، ونلتزم بما يلي:</p>
              <ul className="pp-list">
                <li>لا نجمع أي بيانات من الطلاب إلا بالقدر الضروري واللازم لمتابعة عمليتهم التعليمية.</li>
                <li>لا نستخدم بيانات الطلاب لأي أغراض تجارية أو تسويقية مطلقًا.</li>
                <li>لا نشارك بيانات الطلاب مع أي جهة إلا للضرورة التشغيلية وبما يتفق مع هذه السياسة.</li>
              </ul>
              <div className="pp-note pp-note--ok"><strong>لأولياء الأمور:</strong> يحق لك طلب الاطلاع على بيانات ابنك أو ابنتك، أو تصحيحها، أو حذفها، عبر مراسلتنا على <a href="mailto:contact@gmct.dev" dir="ltr">contact@gmct.dev</a>. وإذا علمنا بجمع بيانات من قاصر دون موافقة وليّ أمره حيث يلزم ذلك، فسنبادر إلى حذفها.</div>
            </div>
          </section>

          <section className="pp-sec" id="s6">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">6</span><h2>مشاركة البيانات مع أطراف ثالثة</h2></div>
            <div className="pp-sec-b">
              <p>نحن لا نبيع، ولا نؤجر، ولا نتاجر ببياناتك الشخصية مع أي جهات خارجية. قد نشارك البيانات فقط بالقدر الضروري مع مزودي الخدمات والشركاء التقنيين الموثوقين لضمان تشغيل الخدمات، شريطة التزامهم بسرية وأمن البيانات وفقًا لمعايير الخصوصية الصارمة.</p>
              <div className="pp-table-wrap">
                <table>
                  <thead><tr><th>الخدمة</th><th>الغرض</th><th>سياسة الخصوصية</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Firebase (Google)</strong></td><td>المصادقة وتسجيل الدخول، وقواعد البيانات والتخزين، وتحليل الأعطال.</td><td><a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">سياسة Firebase</a></td></tr>
                    <tr><td><strong>Google Analytics</strong></td><td>تحليلات الاستخدام وقياس أداء الموقع والتطبيقات.</td><td><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">سياسة Google</a></td></tr>
                    <tr><td><strong>خدمات الاستضافة السحابية</strong></td><td>استضافة الموقع والملفات وتشغيل الخدمات.</td><td>وفق سياسة المزوّد المستخدم</td></tr>
                    <tr><td><strong>بوابات الدفع الإلكتروني (إن وُجدت)</strong></td><td>معالجة المدفوعات بشكل آمن.</td><td>وفق سياسة المزوّد المستخدم</td></tr>
                  </tbody>
                </table>
              </div>
              <p>قد نفصح عن بياناتك أيضًا عندما يوجب القانون ذلك، أو بناءً على طلب رسمي من جهة مختصة، أو لحماية حقوقنا وسلامة المستخدمين.</p>
            </div>
          </section>

          <section className="pp-sec" id="s7">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">7</span><h2>نقل البيانات خارج بلد الإقامة</h2></div>
            <div className="pp-sec-b"><p>قد تُخزَّن بياناتك أو تُعالج على خوادم تابعة لمزودي خدمات سحابية تقع خارج بلد إقامتك. وفي هذه الحالة نحرص على التعامل مع مزودين يطبقون معايير أمنية وخصوصية مناسبة لحماية بياناتك.</p></div>
          </section>

          <section className="pp-sec" id="s8">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">8</span><h2>أمن وحماية المعلومات</h2></div>
            <div className="pp-sec-b">
              <p>نطبق في GMC Technology تدابير أمنية تقنية وتنظيمية متقدمة لحماية بياناتك من الوصول غير المصرح به، أو التعديل، أو الإفشاء، أو الإتلاف. يشمل ذلك استخدام بروتوكولات التشفير القياسية (مثل SSL/TLS) لنقل البيانات وتخزينها بشكل آمن على خوادم محمية، ونسعى إلى مراجعة هذه التدابير وتحديثها باستمرار.</p>
              <div className="pp-note pp-note--warn"><strong>تنبيه:</strong> لا توجد وسيلة نقل أو تخزين إلكتروني آمنة بنسبة 100%. لذلك ننصحك بالحفاظ على سرية كلمة المرور وعدم مشاركتها مع أحد، وإبلاغنا فورًا عند الاشتباه في أي وصول غير مصرح به إلى حسابك.</div>
            </div>
          </section>

          <section className="pp-sec" id="s9">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">9</span><h2>ملفات تعريف الارتباط (Cookies) وتقنيات التتبع</h2></div>
            <div className="pp-sec-b">
              <p>نستخدم ملفات تعريف الارتباط وتقنيات التتبع المشابهة لتحسين تجربة تصفحك للموقع، وتذكر تفضيلاتك، وتحليل حركة المرور. وقد نستخدم الأنواع التالية:</p>
              <div className="pp-table-wrap">
                <table>
                  <thead><tr><th>النوع</th><th>الغرض</th><th>إمكانية التعطيل</th></tr></thead>
                  <tbody>
                    <tr><td><strong>ضرورية</strong></td><td>تشغيل الموقع، وتسجيل الدخول، وحفظ الجلسة، وتأمين الخدمة.</td><td>لا، فالموقع لا يعمل بشكل صحيح بدونها</td></tr>
                    <tr><td><strong>وظيفية</strong></td><td>تذكّر تفضيلاتك، مثل اللغة وإعدادات العرض.</td><td>نعم</td></tr>
                    <tr><td><strong>تحليلية</strong></td><td>فهم طريقة استخدام الموقع وتحسين أدائه (مثل Google Analytics).</td><td>نعم</td></tr>
                  </tbody>
                </table>
              </div>
              <p>يمكنك التحكم في إعدادات ملفات تعريف الارتباط من خلال متصفحك، إلا أن تعطيلها قد يؤثر على عمل بعض ميزات خدماتنا.</p>
            </div>
          </section>

          <section className="pp-sec" id="s10">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">10</span><h2>الإشعارات والرسائل</h2></div>
            <div className="pp-sec-b">
              <p>قد نرسل إليك إشعارات داخل التطبيق أو رسائل بريد إلكتروني لأغراض تشغيلية، مثل التحديثات الأمنية وتنبيهات الحساب وإشعارات الخدمات الهامة.</p>
              <p>يمكنك إيقاف الإشعارات الدورية من إعدادات جهازك أو التطبيق، أو التواصل معنا لإلغاء الاشتراك في الرسائل غير الضرورية. وقد تستمر رسائل الخدمة الضرورية، كالتنبيهات الأمنية، ما دام حسابك قائمًا.</p>
            </div>
          </section>

          <section className="pp-sec" id="s11">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">11</span><h2>الاحتفاظ بالبيانات</h2></div>
            <div className="pp-sec-b">
              <p>نحتفظ ببياناتك الشخصية فقط للفترة الزمنية اللازمة لتحقيق الأغراض الموضحة في هذه السياسة، أو لتلبية الالتزامات القانونية والتنظيمية، أو لحل النزاعات المحتملة.</p>
              <p>عند انتهاء الغرض من الاحتفاظ بالبيانات، نحذفها أو نجعلها مجهولة الهوية بحيث لا يمكن ربطها بك.</p>
            </div>
          </section>

          <section className="pp-sec" id="s12">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">12</span><h2>حقوق المستخدم</h2></div>
            <div className="pp-sec-b">
              <p>يتمتع المستخدم بكامل الحقوق لإدارة بياناته وفقًا للأنظمة المعمول بها، بما في ذلك:</p>
              <ul className="pp-list">
                <li>الوصول إلى بياناتك الشخصية المخزنة لدينا والحصول على نسخة منها.</li>
                <li>تصحيح البيانات غير الدقيقة أو استكمال الناقصة منها.</li>
                <li>طلب حذف حسابك وبياناتك الشخصية المرتبطة به نهائيًا (انظر البند 13).</li>
                <li>الاعتراض على معالجة بياناتك أو طلب تقييدها في الحالات التي يجيزها القانون.</li>
                <li>سحب موافقتك في أي وقت، دون أن يؤثر ذلك على سلامة المعالجة السابقة لسحبها.</li>
                <li>تقديم شكوى إلى الجهة المختصة بحماية البيانات إذا رأيت أن حقوقك لم تُحترم.</li>
              </ul>
              <p>لممارسة أي من هذه الحقوق، راسلنا على <a href="mailto:contact@gmct.dev" dir="ltr">contact@gmct.dev</a>. وقد نطلب منك ما يثبت هويتك حفاظًا على أمن حسابك وبياناتك.</p>
            </div>
          </section>

          <section className="pp-sec" id="s13">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">13</span><h2>حذف الحساب والبيانات (Data Deletion)</h2></div>
            <div className="pp-sec-b">
              <p>يحق لك طلب حذف حسابك وبياناتك الشخصية المرتبطة به نهائيًا، ويمكنك ذلك بإحدى الطريقتين:</p>
              <div className="pp-methods">
                <div className="pp-method"><span className="pp-tag">الطريقة الأولى</span><h3>من داخل التطبيق</h3><p>افتح خيارات التحكم في الحساب داخل التطبيق (حيثما توفرت)، واختر حذف الحساب ثم أكّد الطلب.</p></div>
                <div className="pp-method"><span className="pp-tag">الطريقة الثانية</span><h3>عبر البريد الإلكتروني</h3><ol className="pp-steps"><li>أرسل رسالة إلى <a href="mailto:contact@gmct.dev?subject=%D8%B7%D9%84%D8%A8%20%D8%AD%D8%B0%D9%81%20%D8%AD%D8%B3%D8%A7%D8%A8" dir="ltr">contact@gmct.dev</a> بعنوان «طلب حذف حساب».</li><li>اذكر اسم التطبيق أو المنصة، والبريد الإلكتروني أو رقم الهاتف المسجل بالحساب.</li><li>سنتحقق من هويتك ثم نؤكد لك تنفيذ الحذف.</li></ol></div>
              </div>
              <p>ننفذ طلبات الحذف خلال مدة أقصاها 30 يومًا من تاريخ التحقق من هويتك.</p>
              <div className="pp-note pp-note--warn"><strong>ما قد نحتفظ به:</strong> قد نحتفظ ببعض البيانات الضرورية للوفاء بالتزام قانوني، أو لحل نزاع قائم، أو لمنع الاحتيال، وذلك للمدة التي يستلزمها ذلك فقط.</div>
            </div>
          </section>

          <section className="pp-sec" id="s14">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">14</span><h2>الروابط الخارجية وأطراف الطرف الثالث</h2></div>
            <div className="pp-sec-b"><p>قد تحتوي منصاتنا ومواقعنا على روابط لمواقع أو تطبيقات خارجية لا نقوم بتشغيلها. نحن غير مسؤولين عن ممارسات الخصوصية أو محتوى تلك المواقع، وننصحك بقراءة سياسة الخصوصية الخاصة بكل موقع تزوره.</p></div>
          </section>

          <section className="pp-sec" id="s15">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">15</span><h2>التعديلات على سياسة الخصوصية</h2></div>
            <div className="pp-sec-b"><p>يحتفظ فريق GMC Technology بالحق في تحديث هذه السياسة أو تعديلها من وقت لآخر لمواكبة التطورات التقنية أو المتطلبات القانونية. سيتم نشر أي تغييرات مباشرة على هذه الصفحة مع تحديث تاريخ «آخر تحديث» في أعلاها، ويُعد استمرارك في استخدام الخدمات بعد التعديل موافقة منك عليها.</p></div>
          </section>

          <section className="pp-sec" id="s16">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">16</span><h2>القانون المعمول به</h2></div>
            <div className="pp-sec-b"><p>تخضع هذه السياسة وتُفسَّر وفقًا للقوانين المعمول بها في جمهورية مصر العربية، ونسعى إلى الالتزام بأحكام قانون حماية البيانات الشخصية رقم 151 لسنة 2020 واللوائح ذات الصلة. ولا يخل ذلك بأي حقوق إلزامية تكفلها لك قوانين بلد إقامتك.</p></div>
          </section>

          <section className="pp-sec" id="s17">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">17</span><h2>تواصل معنا</h2></div>
            <div className="pp-sec-b">
              <div className="pp-contact-box">
                <div><h3>هل لديك استفسار؟</h3><p>إذا كان لديك أي استفسار، أو تريد ممارسة حقوقك المتعلقة بالوصول إلى بياناتك أو تعديلها أو حذفها، يُرجى التواصل مع فريق الدعم الفني لـ GMC Technology.</p></div>
                <div className="pp-contact-actions">
                  <a className="btn btn-primary" href="mailto:contact@gmct.dev" dir="ltr">contact@gmct.dev</a>
                  <Link className="btn btn-outline" href="/contact">صفحة التواصل</Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </LegalDocumentShell>
  );
}
