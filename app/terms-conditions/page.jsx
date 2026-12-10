'use client';

import Link from '../../components/LocalizedLink';
import LegalDocumentShell from '../../components/LegalDocumentShell';
import { TERMS_GLANCE, TERMS_TOC } from '../../lib/termsData';
import { useLanguage } from '../../components/LanguageProvider';

export default function TermsPage() {
  const { isEn } = useLanguage();

  const glanceItems = TERMS_GLANCE.map((g) => ({
    ...g,
    title: isEn ? g.titleEn : g.title,
    desc: isEn ? g.descEn : g.desc,
  }));

  const tocItems = TERMS_TOC.map((t) => ({
    ...t,
    title: isEn ? t.titleEn : t.title,
  }));

  return (
    <LegalDocumentShell
      badge={isEn ? 'Service Agreement' : 'اتفاقية استخدام الخدمات'}
      titleStart={isEn ? 'Terms &' : 'الشروط'}
      titleAccent={isEn ? 'Conditions' : 'والأحكام'}
      lead={
        isEn
          ? 'Please read these Terms & Conditions carefully before using websites, mobile apps, platforms, or services provided by GMC Technology Team.'
          : 'يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام مواقع وتطبيقات ومنصات وخدمات GMC Technology Team. استخدامك لخدماتنا يعني موافقتك على ما ورد هنا.'
      }
      updatedLabel={isEn ? 'Last updated: November 2026' : 'آخر تحديث: نوفمبر 2026'}
      tocTitle={isEn ? 'Terms Sections' : 'محتويات الشروط'}
      glanceItems={glanceItems}
      tocItems={tocItems}
      footerEyebrow={isEn ? 'Clarity & Partnership' : 'نلتزم بالوضوح والشراكة'}
      footerTitle={isEn ? 'Ready to Start Your Project?' : 'جاهز لبدء مشروعك معنا؟'}
      footerSubtitle={
        isEn
          ? 'Contact us for a clear written scope, timeline, and transparent quote.'
          : 'تواصل معنا لنوضح لك نطاق العمل والمدة والتكلفة في اتفاق واضح.'
      }
    >
      {isEn ? (
        <>
          <section className="pp-sec" id="t1"><div className="pp-sec-h"><span className="pp-num" dir="ltr">1</span><h2>Acceptance of Terms</h2></div><div className="pp-sec-b"><p>These Terms govern all services provided by GMC Technology Team across gmct.dev, digital platforms, and Android &amp; iOS apps. Using our services constitutes full agreement to these terms and our <Link href="/privacy-policy">Privacy Policy</Link>.</p></div></section>
          <section className="pp-sec" id="t2"><div className="pp-sec-h"><span className="pp-num" dir="ltr">2</span><h2>Description of Services</h2></div><div className="pp-sec-b"><p>We build custom websites, e-commerce storefronts, Android &amp; iOS mobile applications, educational LMS systems, dashboards, and UI/UX solutions.</p></div></section>
          <section className="pp-sec" id="t3"><div className="pp-sec-h"><span className="pp-num" dir="ltr">3</span><h2>Eligibility &amp; Registration</h2></div><div className="pp-sec-b"><p>Users must hold full legal capacity or, for minors using educational apps, operate under parental or guardian supervision and approval.</p></div></section>
          <section className="pp-sec" id="t4"><div className="pp-sec-h"><span className="pp-num" dir="ltr">4</span><h2>User Accounts</h2></div><div className="pp-sec-b"><p>Users are responsible for safeguarding credentials and all activity under their accounts, and must notify support immediately upon suspected compromise.</p></div></section>
          <section className="pp-sec" id="t5"><div className="pp-sec-h"><span className="pp-num" dir="ltr">5</span><h2>Acceptable &amp; Prohibited Use</h2></div><div className="pp-sec-b"><p>Unauthorized access attempts, malware injection, scraping, reverse engineering, or deceptive impersonation are strictly prohibited and may lead to immediate suspension.</p></div></section>
          <section className="pp-sec" id="t6"><div className="pp-sec-h"><span className="pp-num" dir="ltr">6</span><h2>Content &amp; Intellectual Property</h2></div><div className="pp-sec-b"><p>All software architecture, UI assets, trademarks, and proprietary code remain protected under intellectual property laws; user-uploaded content remains yours under a limited hosting license.</p></div></section>
          <section className="pp-sec" id="t7"><div className="pp-sec-h"><span className="pp-num" dir="ltr">7</span><h2>Apps &amp; Educational Platforms</h2></div><div className="pp-sec-b"><p>Course content is provided strictly for personal study; unauthorized recording, redistribution, or resale is prohibited.</p></div></section>
          <section className="pp-sec" id="t8"><div className="pp-sec-h"><span className="pp-num" dir="ltr">8</span><h2>Custom Projects &amp; Contracts</h2></div><div className="pp-sec-b"><p>Custom software scope, milestones, timelines, and deliverable IP transfer upon final payment are specified clearly in each written project agreement.</p></div></section>
          <section className="pp-sec" id="t9"><div className="pp-sec-h"><span className="pp-num" dir="ltr">9</span><h2>Payments, Billing &amp; Refunds</h2></div><div className="pp-sec-b"><p>Prices and milestone schedules are stated upfront prior to billing; digital deliverables already initiated are handled per the refund policy disclosed at purchase.</p></div></section>
          <section className="pp-sec" id="t10"><div className="pp-sec-h"><span className="pp-num" dir="ltr">10</span><h2>Privacy &amp; Data Protection</h2></div><div className="pp-sec-b"><p>Data handling practices and deletion rights are governed by our <Link href="/privacy-policy">Privacy Policy</Link>.</p></div></section>
          <section className="pp-sec" id="t11"><div className="pp-sec-h"><span className="pp-num" dir="ltr">11</span><h2>Third-Party Services</h2></div><div className="pp-sec-b"><p>Integrations such as Firebase, Google Analytics, cloud hosting, and payment gateways remain subject to their respective provider terms.</p></div></section>
          <section className="pp-sec" id="t12"><div className="pp-sec-h"><span className="pp-num" dir="ltr">12</span><h2>Suspension &amp; Termination</h2></div><div className="pp-sec-b"><p>We reserve the right to suspend accounts violating these terms or perform maintenance, and users may close accounts anytime.</p></div></section>
          <section className="pp-sec" id="t13"><div className="pp-sec-h"><span className="pp-num" dir="ltr">13</span><h2>Disclaimer &amp; Liability</h2></div><div className="pp-sec-b"><p>Services are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis to the fullest extent permitted by law, without waiving mandatory consumer rights.</p></div></section>
          <section className="pp-sec" id="t14"><div className="pp-sec-h"><span className="pp-num" dir="ltr">14</span><h2>Amendments</h2></div><div className="pp-sec-b"><p>We may update these terms as services evolve, updating the revision date at the top of this page.</p></div></section>
          <section className="pp-sec" id="t15"><div className="pp-sec-h"><span className="pp-num" dir="ltr">15</span><h2>Governing Law &amp; Disputes</h2></div><div className="pp-sec-b"><p>These terms are governed by the laws of the Arab Republic of Egypt, prioritizing amicable resolution prior to court jurisdiction.</p></div></section>
          <section className="pp-sec" id="t16">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">16</span><h2>Contact Us</h2></div>
            <div className="pp-sec-b">
              <div className="pp-contact-box">
                <div><h3>Have a question?</h3><p>Contact GMC Technology for any clarification regarding these terms.</p></div>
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
          <section className="pp-sec" id="t1">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">1</span><h2>القبول بالشروط</h2></div>
            <div className="pp-sec-b">
              <p>تسري هذه الشروط والأحكام على جميع خدمات GMC Technology Team («نحن» أو «الفريق»)، وتشمل موقعنا الإلكتروني gmct.dev، والمنصات الرقمية، وتطبيقات الهواتف الذكية على نظامي Android وiOS، وأي خدمات أخرى نطلقها وتشير إلى هذه الشروط.</p>
              <p>باستخدامك لأي من خدماتنا أو تسجيلك فيها، فإنك تقر بأنك قرأت هذه الشروط وفهمتها ووافقت عليها كاملةً، وعلى جميع السياسات المرتبطة بها، ومنها <Link href="/privacy-policy">سياسة الخصوصية</Link>. وإذا كنت لا توافق على أي بند منها، فيُرجى التوقف عن استخدام الخدمات.</p>
            </div>
          </section>

          <section className="pp-sec" id="t2">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">2</span><h2>وصف الخدمات</h2></div>
            <div className="pp-sec-b">
              <p>تقدم GMC Technology حلولًا تقنية للأفراد والمؤسسات، تشمل:</p>
              <ul className="pp-list">
                <li>تطوير مواقع الويب وتصميمها وتخصيصها.</li>
                <li>تطوير تطبيقات الهواتف الذكية، ومنها التطبيقات التعليمية.</li>
                <li>بناء المنصات الرقمية والأنظمة المخصصة.</li>
                <li>خدمات التصميم والهوية البصرية والدعم الفني.</li>
              </ul>
              <p>قد تختلف الخدمات المتاحة من وقت لآخر، ونحتفظ بالحق في إضافة خدمات جديدة أو تعديل الخدمات القائمة وفق ما هو موضح في البند 12.</p>
            </div>
          </section>

          <section className="pp-sec" id="t3">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">3</span><h2>الأهلية والتسجيل</h2></div>
            <div className="pp-sec-b">
              <p>لاستخدام خدماتنا، يجب أن تكون ذا أهلية قانونية كاملة للتعاقد وفق القوانين المعمول بها في بلد إقامتك.</p>
              <div className="pp-note pp-note--ok"><strong>للطلاب والقُصّر:</strong> يجوز لمن هم دون السن القانونية استخدام منصاتنا التعليمية تحت إشراف وليّ الأمر وبموافقته. وبموافقة وليّ الأمر على هذه الشروط، فإنه يتحمل مسؤولية استخدام ابنه أو ابنته للخدمات.</div>
              <p>عند التسجيل، يلتزم المستخدم بتقديم معلومات صحيحة ودقيقة وكاملة، وبتحديثها كلما تغيرت.</p>
            </div>
          </section>

          <section className="pp-sec" id="t4">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">4</span><h2>حسابات المستخدمين</h2></div>
            <div className="pp-sec-b">
              <ul className="pp-list">
                <li>يتحمل المستخدم مسؤولية الحفاظ على سرية بيانات حسابه، بما فيها كلمة المرور.</li>
                <li>يتحمل المستخدم مسؤولية جميع الأنشطة التي تتم عبر حسابه.</li>
                <li>يجب إبلاغنا فورًا عند الاشتباه في أي استخدام غير مصرح به للحساب.</li>
                <li>لا يجوز نقل الحساب أو بيعه أو مشاركته مع الغير.</li>
                <li>يحق لنا تعليق أو إلغاء أي حساب يخالف هذه الشروط، وفق ما هو موضح في البند 12.</li>
              </ul>
            </div>
          </section>

          <section className="pp-sec" id="t5">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">5</span><h2>الاستخدام المسموح والمحظور</h2></div>
            <div className="pp-sec-b">
              <p>يلتزم المستخدم باستخدام الخدمات لأغراض قانونية ومشروعة فقط. ويُحظر على وجه الخصوص:</p>
              <ul className="pp-list">
                <li>محاولة اختراق الخدمات أو تعطيلها أو الوصول غير المصرح به إلى أنظمتنا أو حسابات الآخرين.</li>
                <li>نشر برمجيات خبيثة أو أكواد ضارة، أو إجراء فحص أو اختبار اختراق دون إذن كتابي مسبق.</li>
                <li>استخراج بيانات المنصات آليًا (Scraping) أو الهندسة العكسية للتطبيقات أو محاولة استخراج الشيفرة المصدرية.</li>
                <li>رفع أو نشر محتوى مخالف للقانون أو مسيء أو ينتهك حقوق الآخرين.</li>
                <li>انتحال هوية شخص آخر أو تقديم بيانات مضللة.</li>
                <li>استخدام الخدمات بما يضر بغيرك من المستخدمين أو بسمعة الفريق.</li>
              </ul>
              <div className="pp-note pp-note--warn"><strong>تنبيه:</strong> مخالفة هذه البنود قد تؤدي إلى تعليق الحساب أو إنهائه فورًا، ولا يخل ذلك بحقنا في اتخاذ الإجراءات القانونية المناسبة.</div>
            </div>
          </section>

          <section className="pp-sec" id="t6">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">6</span><h2>المحتوى والملكية الفكرية</h2></div>
            <div className="pp-sec-b">
              <p>جميع المحتويات والأكواد والتصاميم والشعارات والعلامات التجارية والمواد التعليمية المتاحة عبر خدماتنا هي ملك لـ GMC Technology أو لشركائها المرخِّصين، ومحمية بموجب قوانين الملكية الفكرية. ولا يجوز نسخها أو توزيعها أو تعديلها أو إعادة استخدامها دون إذن كتابي مسبق.</p>
              <p><strong>محتوى المستخدم:</strong> تبقى ملكية المحتوى الذي ترفعه أنت لك، وتمنحنا ترخيصًا محدودًا لاستضافته وعرضه بالقدر اللازم لتشغيل الخدمة فقط. وتقر بأنك تملك الحق في نشر هذا المحتوى وأنه لا ينتهك حقوق أي طرف آخر.</p>
            </div>
          </section>

          <section className="pp-sec" id="t7">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">7</span><h2>التطبيقات والمنصات التعليمية</h2></div>
            <div className="pp-sec-b">
              <p>تهدف تطبيقاتنا ومنصاتنا التعليمية إلى تقديم محتوى تدريبي وإرشادي يدعم العملية التعليمية. وبهذا الصدد:</p>
              <ul className="pp-list">
                <li>لا نضمن تحقيق نتائج تعليمية أو درجات محددة، إذ يعتمد ذلك على اجتهاد المستخدم وطريقة استخدامه للمحتوى.</li>
                <li>المحتوى التعليمي للاستخدام الشخصي فقط، ولا يجوز تسجيله أو إعادة نشره أو بيعه.</li>
                <li>قد نحدّث المحتوى أو نعدّله أو نحذف جزءًا منه لتحسين الجودة أو لأسباب تشغيلية.</li>
                <li>تُعامل بيانات الطلاب وفق ما ورد في سياسة الخصوصية، ولا تُستخدم لأغراض تسويقية.</li>
              </ul>
            </div>
          </section>

          <section className="pp-sec" id="t8">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">8</span><h2>المشاريع والخدمات المخصصة</h2></div>
            <div className="pp-sec-b">
              <p>عند التعاقد معنا على تطوير موقع أو تطبيق أو نظام مخصص، تُحدَّد نطاق العمل والمدة والتكلفة في اتفاق مكتوب أو عرض سعر معتمد بين الطرفين، وتسري عليه هذه الشروط فيما لا يخالفه.</p>
              <ul className="pp-list">
                <li>يلتزم العميل بتزويدنا بالمحتوى والمعلومات والصلاحيات اللازمة في الوقت المناسب، وقد يؤدي التأخير إلى تأخر التسليم.</li>
                <li>الطلبات الإضافية الخارجة عن نطاق العمل المتفق عليه قد تستوجب تكلفة ومدة إضافية.</li>
                <li>تنتقل حقوق ملكية التسليمات النهائية إلى العميل بعد سداد كامل المستحقات، ما لم يُنص على خلاف ذلك في الاتفاق.</li>
                <li>نحتفظ بحق استعمال الأدوات والمكتبات والأكواد العامة التي لا تخص العميل، وبحق ذكر المشروع ضمن أعمالنا ما لم يُتفق على السرية.</li>
              </ul>
            </div>
          </section>

          <section className="pp-sec" id="t9">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">9</span><h2>الدفع والاشتراكات والاسترداد</h2></div>
            <div className="pp-sec-b">
              <p>في حال وجود خدمات مدفوعة، تُعرض الأسعار وشروط الدفع ومدة الاشتراك بوضوح قبل إتمام الشراء. وتُعالج المدفوعات عبر بوابات دفع موثوقة، ولا نخزّن بيانات البطاقة المصرفية الكاملة على خوادمنا.</p>
              <ul className="pp-list">
                <li>الأسعار قابلة للتغيير، ولا يسري التغيير على اشتراك قائم إلا عند تجديده، مع إخطارك مسبقًا.</li>
                <li>لا تُسترد المبالغ المدفوعة إلا وفق سياسة الاسترداد المعلنة وقت الشراء أو المنصوص عليها في الاتفاق.</li>
                <li>الخدمات الرقمية التي بدأ تنفيذها أو تفعيلها قد تكون غير قابلة للاسترداد، حسب طبيعتها.</li>
                <li>يتحمل المستخدم أي رسوم أو ضرائب تفرضها جهة الدفع أو القانون المعمول به.</li>
              </ul>
            </div>
          </section>

          <section className="pp-sec" id="t10">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">10</span><h2>الخصوصية وحماية البيانات</h2></div>
            <div className="pp-sec-b">
              <p>نحترم خصوصيتك ونلتزم بحماية بياناتك. تُعد سياسة الخصوصية جزءًا لا يتجزأ من هذه الشروط، وتوضح ما نجمعه من بيانات وكيف نستخدمها ونحميها وكيف يمكنك ممارسة حقوقك، ومنها طلب حذف حسابك.</p>
              <div className="pp-note"><strong>اطّلع على سياسة الخصوصية:</strong> <Link href="/privacy-policy">سياسة الخصوصية لـ GMC Technology</Link></div>
            </div>
          </section>

          <section className="pp-sec" id="t11">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">11</span><h2>خدمات الأطراف الثالثة</h2></div>
            <div className="pp-sec-b"><p>تعتمد خدماتنا على أطراف ثالثة موثوقة، مثل Firebase وGoogle Analytics وخدمات الاستضافة وبوابات الدفع، وتخضع هذه الخدمات لشروط وسياسات مزوّديها. كما قد تحتوي منصاتنا على روابط لمواقع أو تطبيقات خارجية لا نشغّلها، ولا نتحمل مسؤولية محتواها أو ممارسات الخصوصية فيها، وننصحك بمراجعة شروط كل جهة قبل استخدامها.</p></div>
          </section>

          <section className="pp-sec" id="t12">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">12</span><h2>تعليق الخدمات وإنهاء الحساب</h2></div>
            <div className="pp-sec-b">
              <p>يحق لنا تعليق حسابك أو تقييد وصولك أو إنهاؤه، مؤقتًا أو دائمًا، عند مخالفة هذه الشروط أو الاشتباه في نشاط احتيالي أو ضار، أو إذا اقتضى القانون ذلك. ونسعى قدر الإمكان إلى إخطارك بالسبب عند اتخاذ هذا الإجراء.</p>
              <p>كما نحتفظ بالحق في تعديل أي خدمة أو إيقافها، مؤقتًا أو دائمًا، عند الضرورة، كأعمال الصيانة أو التحديثات الأمنية أو لأسباب تشغيلية أو قانونية، وقد يتم ذلك دون إشعار مسبق في الحالات الطارئة.</p>
              <p>ويمكنك في أي وقت التوقف عن استخدام الخدمات وطلب حذف حسابك وفق الإجراءات الموضحة في سياسة الخصوصية.</p>
            </div>
          </section>

          <section className="pp-sec" id="t13">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">13</span><h2>إخلاء وتحديد المسؤولية</h2></div>
            <div className="pp-sec-b">
              <p>نبذل جهدنا لتقديم خدمات مستقرة وآمنة، لكنها تُقدَّم «كما هي» و«حسب توافرها»، ولا نضمن خلوها من الأخطاء أو انقطاعها أو ملاءمتها لغرض بعينه.</p>
              <p>وإلى أقصى حد يسمح به القانون، لا تتحمل GMC Technology أي مسؤولية عن الأضرار غير المباشرة أو التبعية أو الخسائر في الأرباح أو البيانات الناتجة عن استخدام الخدمات أو عدم القدرة على استخدامها، بما في ذلك الانقطاعات الناتجة عن مزودي الخدمات الخارجيين أو ظروف خارجة عن إرادتنا.</p>
              <div className="pp-note pp-note--warn"><strong>ملاحظة:</strong> لا يخل هذا البند بأي حقوق إلزامية يكفلها لك القانون، ولا يستبعد مسؤوليتنا في الحالات التي لا يجيز القانون استبعادها.</div>
            </div>
          </section>

          <section className="pp-sec" id="t14">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">14</span><h2>التعديلات على الشروط</h2></div>
            <div className="pp-sec-b"><p>قد نحدّث هذه الشروط والأحكام من وقت لآخر لمواكبة التطورات التقنية أو المتطلبات القانونية. وسيتم نشر أي تغييرات على هذه الصفحة مع تحديث تاريخ «آخر تحديث» في أعلاها، وقد نخطرك بالتعديلات الجوهرية عبر البريد الإلكتروني أو داخل التطبيق. ويُعد استمرارك في استخدام الخدمات بعد التعديل موافقة منك عليه.</p></div>
          </section>

          <section className="pp-sec" id="t15">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">15</span><h2>القانون وحل النزاعات</h2></div>
            <div className="pp-sec-b">
              <p>تخضع هذه الشروط وتُفسَّر وفقًا للقوانين المعمول بها في جمهورية مصر العربية. ونفضّل حل أي خلاف وديًا أولًا عبر التواصل مع فريق الدعم، وفي حال تعذر ذلك، تختص المحاكم المصرية المختصة بالنظر في النزاع، دون الإخلال بأي حقوق إلزامية تكفلها لك قوانين بلد إقامتك.</p>
              <p>وإذا تبيّن بطلان أي بند من هذه الشروط أو عدم قابليته للتنفيذ، يبقى باقي البنود سارية المفعول.</p>
            </div>
          </section>

          <section className="pp-sec" id="t16">
            <div className="pp-sec-h"><span className="pp-num" dir="ltr">16</span><h2>تواصل معنا</h2></div>
            <div className="pp-sec-b">
              <div className="pp-contact-box">
                <div><h3>هل لديك استفسار؟</h3><p>لأي استفسار بخصوص الشروط والأحكام أو استخدام خدماتنا، يُرجى التواصل مع فريق GMC Technology.</p></div>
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
