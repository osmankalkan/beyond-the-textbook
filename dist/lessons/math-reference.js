import {cs, p2p} from './kurose-ross-8e/2-1/study.js';
import {defenseFraction} from './kurose-ross-8e/1-6/study.js';
import {yearGap, protocolGap} from './kurose-ross-8e/1-7/study.js';
import {bits, first} from './kurose-ross-8e/1-8/study.js';
import {layerFormulas} from './kurose-ross-8e/1-5/study.js';
import {networkCoreFormulas} from './kurose-ross-8e/1-3/study.js';
import {T, v, n, o, r, p, f, pow, sub, prime, eq, plus, minus, x, y, C, dx, dy, fn, exp, abs, integral, dot} from '../study/math.js';
import {pickLang} from '../i18n.js';

const rule=(tr,en,math)=>({label:T(tr,en),math});
const defIntegral=(a,b,body)=>`<msubsup>${o('∫')}${r(a)}${r(b)}</msubsup>${body}`;

/* Derivative rules. Every fragment is inserted inside the app's <math><mrow> root. */
const dPowerX=rule('Kuvvet kuralı','Power rule',f(v('d'),dx)+pow(x,v('n'))+eq+v('n')+pow(x,v('n')+minus+n(1)));
const dPowerU=rule('Genelleştirilmiş kuvvet kuralı','Generalized power rule',f(v('d'),dx)+pow(v('u'),v('n'))+eq+v('n')+pow(v('u'),v('n')+minus+n(1))+prime('u'));
const dExp=rule('Üstel fonksiyon','Exponential function',f(v('d'),dx)+exp(x)+eq+exp(x));
const dExpChain=rule('Zincirli üstel','Exponential with chain rule',f(v('d'),dx)+exp(v('u'))+eq+exp(v('u'))+prime('u'));
const dLn=rule('Logaritma','Logarithm',f(v('d'),dx)+fn('ln',v('u'))+eq+f(prime('u'),v('u')));
const dSin=rule('Sinüs','Sine',f(v('d'),dx)+fn('sin',v('u'))+eq+prime('u')+fn('cos',v('u')));
const dCos=rule('Kosinüs','Cosine',f(v('d'),dx)+fn('cos',v('u'))+eq+minus+prime('u')+fn('sin',v('u')));
const dArctan=rule('Arktanjant','Arctangent',f(v('d'),dx)+fn('arctan',v('u'))+eq+f(prime('u'),n(1)+plus+pow(v('u'),n(2))));
const dProduct=rule('Çarpım kuralı','Product rule',prime(p(v('u')+v('v')))+eq+prime('u')+v('v')+plus+v('u')+prime('v'));
const dQuotient=rule('Bölüm kuralı','Quotient rule',prime(p(f(v('u'),v('v'))))+eq+f(prime('u')+v('v')+minus+v('u')+prime('v'),pow(v('v'),n(2))));
const dChain=rule('Zincir kuralı','Chain rule',f(v('d')+y,v('d')+x)+eq+f(v('d')+y,v('d')+v('u'))+f(v('d')+v('u'),v('d')+x));
const dLinear=rule('Doğrusallık','Linearity',prime(p(sub(v('c'),n(1))+v('u')+plus+sub(v('c'),n(2))+v('v')))+eq+sub(v('c'),n(1))+prime('u')+plus+sub(v('c'),n(2))+prime('v'));
const dImplicit=rule('Kapalı türev','Implicit differentiation',fn('F',x+o(',')+y)+eq+n(0)+o('⟹')+prime('y')+eq+minus+f(sub(v('F'),x),sub(v('F'),y)));
const dParametric=rule('Parametrik türev','Parametric derivative',f(v('d')+y,v('d')+x)+eq+f(f(v('d')+y,v('d')+v('t')),f(v('d')+x,v('d')+v('t'))));
const dReciprocal=rule('Ters türev','Inverse derivative',f(v('d')+x,v('d')+y)+eq+f(n(1),f(v('d')+y,v('d')+x)));
const dTotal=rule('Tam diferansiyel','Total differential',v('d')+v('u')+eq+sub(v('u'),x)+dx+plus+sub(v('u'),y)+dy);
const dMixed=rule('Karışık kısmi türev','Mixed partial derivative',sub(v('u'),x+y)+eq+sub(v('u'),y+x));
const dOperator=rule('D operatörü','The D operator',pow(v('D'),v('n'))+v('y')+eq+pow(v('y'),p(v('n'))));
const dExpLambda=rule('Karakteristik üstel','Characteristic exponential',pow(v('D'),v('n'))+exp(v('λ')+x)+eq+pow(v('λ'),v('n'))+exp(v('λ')+x));
const dSinh=rule('Hiperbolik sinüs','Hyperbolic sine',f(v('d'),dx)+fn('sinh',v('u'))+eq+prime('u')+fn('cosh',v('u')));
const dCosh=rule('Hiperbolik kosinüs','Hyperbolic cosine',f(v('d'),dx)+fn('cosh',v('u'))+eq+prime('u')+fn('sinh',v('u')));
const dEuler=rule('Euler operatörü','Euler operator',pow(x,n(2))+pow(v('D'),n(2))+y+eq+v('𝒟')+p(v('𝒟')+minus+n(1))+y);
const sVar=v('s'),FVar=v('F'),LVar=v('ℒ');
const dLaplacePrime=rule('Türevin dönüşümü','Transform of derivative',LVar+p(prime('f')+p(v('t')))+eq+sVar+FVar+p(sVar)+minus+fn('f',n(0)));
const dLaplaceSecond=rule('İkinci türevin dönüşümü','Second derivative transform',LVar+p(prime('f',2)+p(v('t')))+eq+pow(sVar,n(2))+FVar+p(sVar)+minus+sVar+fn('f',n(0))+minus+prime('f')+p(n(0)));
const dLaplaceParam=rule('s bölgesinde türev','Differentiation in s',f(v('d'),v('d')+sVar)+FVar+p(sVar)+eq+minus+LVar+p(v('t')+fn('f',v('t'))));
const dLaplaceShift=rule('Frekans kaydırma','Frequency shifting',LVar+p(exp(v('a')+v('t'))+fn('f',v('t')))+eq+FVar+p(sVar+minus+v('a')));
const dHeavisideShift=rule('İkinci kaydırma teoremi','Second shifting theorem',LVar+p(fn('f',v('t')+minus+v('a'))+fn('H',v('t')+minus+v('a')))+eq+exp(minus+v('a')+sVar)+FVar+p(sVar));
const dHeavisideDist=rule('Basamak türevi','Derivative of step',f(v('d'),v('d')+v('t'))+fn('H',v('t')+minus+v('a'))+eq+fn('δ',v('t')+minus+v('a')));
const dDiracLaplace=rule('Dirac delta dönüşümü','Dirac delta transform',LVar+p(fn('δ',v('t')+minus+v('a')))+eq+exp(minus+v('a')+sVar));
const dDiracModulated=rule('Modüle darbe dönüşümü','Modulated impulse transform',LVar+p(fn('f',v('t'))+fn('δ',v('t')+minus+v('a')))+eq+exp(minus+v('a')+sVar)+fn('f',v('a')));
const LinvVar=pow(LVar,minus+n(1));
const dInverseLinear=rule('Ters Laplace doğrusallığı','Inverse Laplace linearity',LinvVar+p(sub(v('c'),n(1))+sub(FVar,n(1))+plus+sub(v('c'),n(2))+sub(FVar,n(2)))+eq+sub(v('c'),n(1))+sub(fn('f',v('t')),n(1))+plus+sub(v('c'),n(2))+sub(fn('f',v('t')),n(2)));
const dInverseShift=rule('Ters frekans kaydırma','Inverse frequency shift',LinvVar+p(FVar+p(sVar+minus+v('a')))+eq+exp(v('a')+v('t'))+fn('f',v('t')));

/* Integral rules. */
const iPower=rule('Kuvvet kuralı','Power rule',integral(pow(x,v('n'))+dx)+eq+f(pow(x,v('n')+plus+n(1)),v('n')+plus+n(1))+plus+C+o(',')+v('n')+o('≠')+minus+n(1));
const iReciprocal=rule('Ters fonksiyon','Reciprocal',integral(f(dx,x))+eq+fn('ln',abs(x))+plus+C);
const iLogU=rule('Logaritmik integral','Logarithmic integral',integral(f(v('d')+v('u'),v('u')))+eq+fn('ln',abs(v('u')))+plus+C);
const iShift=rule('Doğrusal payda','Linear denominator',integral(f(dx,x+minus+v('a')))+eq+fn('ln',abs(x+minus+v('a')))+plus+C);
const iExp=rule('Üstel fonksiyon','Exponential function',integral(exp(x)+dx)+eq+exp(x)+plus+C);
const iExpA=rule('Ölçekli üstel','Scaled exponential',integral(exp(v('a')+x)+dx)+eq+f(n(1),v('a'))+exp(v('a')+x)+plus+C+o(',')+v('a')+o('≠')+n(0));
const iSin=rule('Sinüs','Sine',integral(fn('sin',x)+dx)+eq+minus+fn('cos',x)+plus+C);
const iCos=rule('Kosinüs','Cosine',integral(fn('cos',x)+dx)+eq+fn('sin',x)+plus+C);
const iSinh=rule('Hiperbolik sinüs','Hyperbolic sine',integral(fn('sinh',x)+dx)+eq+fn('cosh',x)+plus+C);
const iCosh=rule('Hiperbolik kosinüs','Hyperbolic cosine',integral(fn('cosh',x)+dx)+eq+fn('sinh',x)+plus+C);
const iInverseD=rule('Ters operatör','Inverse operator',pow(v('D'),minus+n(1))+fn('f',x)+eq+integral(fn('f',x)+dx));
const iSub=rule('Değişken değiştirme','Substitution',integral(fn('f',fn('g',x))+prime('g')+p(x)+dx)+eq+integral(fn('f',v('u'))+v('d')+v('u')));
const iParts=rule('Kısmi integrasyon','Integration by parts',integral(v('u')+v('d')+v('v'))+eq+v('u')+v('v')+minus+integral(v('v')+v('d')+v('u')));
const iArctan=rule('Arktanjant integrali','Arctangent integral',integral(f(v('d')+v('u'),n(1)+plus+pow(v('u'),n(2))))+eq+fn('arctan',v('u'))+plus+C);
const iLinear=rule('Doğrusallık','Linearity',integral(p(sub(v('c'),n(1))+v('u')+plus+sub(v('c'),n(2))+v('v'))+dx)+eq+sub(v('c'),n(1))+integral(v('u')+dx)+plus+sub(v('c'),n(2))+integral(v('v')+dx));
const iFTC=rule('Belirli integral','Definite integral',defIntegral(v('a'),v('b'),prime('F')+p(x)+dx)+eq+v('F')+p(v('b'))+minus+v('F')+p(v('a')));
const iSeparable=rule('Ayrılabilir denklem','Separable equation',integral(f(v('d')+y,fn('g',y)))+eq+integral(fn('f',x)+dx));
const iRepeated=rule('Ardışık integrasyon','Repeated integration',integral(pow(v('y'),p(v('n')))+dx)+eq+pow(v('y'),p(v('n')+minus+n(1)))+plus+C);
const iPotential=rule('Potansiyel fonksiyon','Potential function',v('u')+p(x+o(',')+y)+eq+integral(fn('M',x+o(',')+y)+dx)+plus+fn('g',y));
const iPartialFrac=rule('Basit kesirlere ayırma','Partial fractions',f(n(1),y+p(n(1)+minus+y))+eq+f(n(1),y)+plus+f(n(1),n(1)+minus+y));
const iLaplaceDef=rule('Laplace çekirdek integrali','Kernel integral',defIntegral(n(0),v('∞'),exp(minus+sVar+v('t'))+v('d')+v('t'))+eq+f(n(1),sVar)+o(',')+sVar+o('>')+n(0));
const iLaplaceExp=rule('Üstel çekirdek integrali','Shifted kernel integral',defIntegral(n(0),v('∞'),exp(minus+p(sVar+minus+v('a'))+v('t'))+v('d')+v('t'))+eq+f(n(1),sVar+minus+v('a'))+o(',')+sVar+o('>')+v('a'));
const iLaplaceSin=rule('Sinüs çekirdek integrali','Sine kernel integral',defIntegral(n(0),v('∞'),exp(minus+sVar+v('t'))+fn('sin',v('ω')+v('t'))+v('d')+v('t'))+eq+f(v('ω'),pow(sVar,n(2))+plus+pow(v('ω'),n(2))));
const iLaplaceCos=rule('Kosinüs çekirdek integrali','Cosine kernel integral',defIntegral(n(0),v('∞'),exp(minus+sVar+v('t'))+fn('cos',v('ω')+v('t'))+v('d')+v('t'))+eq+f(sVar,pow(sVar,n(2))+plus+pow(v('ω'),n(2))));
const iHeavisideStep=rule('Basamak çekirdek integrali','Delayed step integral',defIntegral(v('a'),v('∞'),exp(minus+sVar+v('t'))+v('d')+v('t'))+eq+f(exp(minus+v('a')+sVar),sVar));
const iHeavisidePulse=rule('Darbe pencere integrali','Pulse window integral',defIntegral(v('a'),v('b'),exp(minus+sVar+v('t'))+v('d')+v('t'))+eq+f(exp(minus+v('a')+sVar)+minus+exp(minus+v('b')+sVar),sVar));
const iDiracArea=rule('Dirac alan integrali','Dirac unit area',integral(fn('δ',v('t')+minus+v('a'))+v('d')+v('t'))+eq+n(1));
const iDiracSifting=rule('Süzme özelliği integrali','Sifting property integral',integral(fn('g',v('t'))+fn('δ',v('t')+minus+v('a'))+v('d')+v('t'))+eq+fn('g',v('a')));
const iInverseConvolution=rule('Konvolüsyon teoremi','Convolution theorem',LinvVar+p(FVar+p(sVar)+v('G')+p(sVar))+eq+defIntegral(n(0),v('t'),fn('f',v('u'))+fn('g',v('t')+minus+v('u'))+v('d')+v('u')));
const iInversePartialFrac=rule('Kısmi kesir ayrışımı','Partial fraction decomposition',f(n(1),p(sVar+minus+v('a'))+p(sVar+minus+v('b')))+eq+f(n(1),v('a')+minus+v('b'))+p(f(n(1),sVar+minus+v('a'))+minus+f(n(1),sVar+minus+v('b'))));

/* Section 7.1: particle motion in a plane and a multi-story shear building. */
const dNewtonRect=rule('Dikdörtgen koordinatlarda Newton','Newton in rectangular coordinates',v('m')+dot(x,2)+eq+sub(v('F'),x)+p(x+o(',')+y+o(',')+v('t')));
const dRadialAccel=rule('Radyal ivme','Radial acceleration',sub(v('a'),v('r'))+eq+dot(v('r'),2)+minus+v('r')+pow(dot(v('θ')),n(2)));
const dAngularAccel=rule('Açısal ivme','Angular acceleration',sub(v('a'),v('θ'))+eq+n(2)+dot(v('r'))+dot(v('θ'))+plus+v('r')+dot(v('θ'),2));
const dPolarChain=rule('Kutupsal zincir kuralı','Polar chain rule',x+eq+v('r')+fn('cos',v('θ'))+o('⟹')+dot(x)+eq+dot(v('r'))+fn('cos',v('θ'))+minus+v('r')+dot(v('θ'))+fn('sin',v('θ')));
const dStateDerivative=rule('Durum türevi','State derivative',dot(v('y'))+eq+v('A')+p(v('t'))+v('y')+plus+v('B')+v('f')+p(v('t')));
const dPolarBalance=rule('Radyal kuvvet dengesi','Radial force balance',v('m')+p(dot(v('r'),2)+minus+v('r')+pow(dot(v('θ')),n(2)))+eq+sub(v('F'),v('r')));
const iImpulse=rule('İtki–momentum','Impulse–momentum',integral(v('F')+v('d')+v('t'))+eq+v('m')+sub(v('v'),n(2))+minus+v('m')+sub(v('v'),n(1)));
const iAngularImpulse=rule('Açısal itki','Angular impulse',integral(v('M')+v('d')+v('t'))+eq+sub(v('L'),n(2))+minus+sub(v('L'),n(1)));
const iWorkEnergy=rule('İş–enerji','Work–energy',integral(v('F')+v('d')+x)+eq+f(n(1),n(2))+v('m')+pow(sub(v('v'),n(2)),n(2))+minus+f(n(1),n(2))+v('m')+pow(sub(v('v'),n(1)),n(2)));
const iPolarArea=rule('Kutupsal alan','Polar area',v('A')+eq+f(n(1),n(2))+integral(pow(v('r'),n(2))+v('d')+v('θ')));
const iStateTransition=rule('Durum geçiş integrali','State transition integral',v('y')+p(v('t'))+eq+exp(v('A')+v('t'))+v('y')+p(n(0))+plus+defIntegral(n(0),v('t'),exp(v('A')+p(v('t')+minus+v('τ')))+v('B')+v('F')+p(v('τ'))+v('d')+v('τ')));
const iDuhamel=rule('Duhamel integrali','Duhamel integral',x+p(v('t'))+eq+defIntegral(n(0),v('t'),v('h')+p(v('t')+minus+v('τ'))+v('F')+p(v('τ'))+v('d')+v('τ')));

/* Section 7.2: operator method for linear differential systems. */
const dOperatorDet=rule('Operatör determinantı','Operator determinant',fn('φ',v('D'))+eq+fn('det',o('[')+v('φ')+sub(v('i'),v('j'))+p(v('D'))+o(']')));
const dCramerOperator=rule('Operatörlü Cramer kuralı',"Cramer's rule with operators",sub(x,v('P'))+p(v('t'))+eq+f(n(1),fn('φ',v('D')))+sub(v('Δ'),x)+p(v('t')));
const dOperatorShift=rule('Üstel kaydırma kuralı','Exponential shift rule',f(n(1),fn('P',v('D')))+p(exp(v('a')+v('t'))+fn('g',v('t')))+eq+exp(v('a')+v('t'))+f(n(1),fn('P',v('D')+plus+v('a')))+fn('g',v('t')));
const dOperatorResonance=rule('Rezonans operatör kuralı','Resonance operator rule',f(n(1),pow(v('D'),n(2))+plus+pow(v('ω'),n(2)))+fn('sin',v('ω')+v('t'))+eq+minus+f(v('t'),n(2)+v('ω'))+fn('cos',v('ω')+v('t')));
const iParamVariation=rule('Parametre değişimi integrali','Variation of parameters integral',sub(v('c'),v('i'))+p(v('t'))+eq+integral(f(sub(v('Δ'),v('i'))+p(v('t')),v('Δ')+p(v('t')))+v('d')+v('t')));
const iInverseOpIntegral=rule('Ters operatör integrali','Inverse operator integral',f(n(1),v('D'))+fn('f',v('t'))+eq+defIntegral(n(0),v('t'),fn('f',v('τ'))+v('d')+v('τ')));

/* Section 7.3: Laplace transform method for systems of linear differential equations. */
const dLaplaceSystemCramer=rule('s bölgesinde Cramer kuralı',"Cramer's rule in s-domain",sub(v('X'),v('i'))+p(sVar)+eq+f(sub(v('Δ'),v('i'))+p(sVar),v('Δ')+p(sVar)));
const dLaplaceResolvent=rule('Rezolvent matrisi','Resolvent matrix',fn('Φ',sVar)+eq+pow(sVar+v('I')+minus+v('A'),minus+n(1)));

/* Section 7.4: Matrix method for systems of linear differential equations. */
const dMatrixCharEq=rule('Karakteristik denklem','Characteristic equation',fn('det',v('A')+minus+v('λ')+v('I'))+eq+n(0));
const dEigenCondition=rule('Özvektör koşulu','Eigenvector condition',v('A')+v('v')+eq+v('λ')+v('v'));
const dJordanChain=rule('Genelleştirilmiş özvektör zinciri','Generalized eigenvector chain',p(v('A')+minus+v('λ')+v('I'))+sub(v('v'),n(2))+eq+sub(v('v'),n(1)));
const dFundamentalMatrixEq=rule('Temel matris diferansiyel denklemi','Fundamental matrix equation',dot(v('X'))+p(v('t'))+eq+v('A')+v('X')+p(v('t')));
const iMatrixVariation=rule('Matris parametre değişimi','Matrix variation of parameters',sub(x,v('P'))+p(v('t'))+eq+v('X')+p(v('t'))+integral(pow(v('X'),minus+n(1))+p(v('t'))+v('f')+p(v('t'))+v('d')+v('t')));
const iTanIntegral=rule('Tanjant integrali','Tangent integral',integral(fn('tan',v('t'))+v('d')+v('t'))+eq+minus+fn('ln',abs(fn('cos',v('t')))));
const iModalTransform=rule('Modal koordinat dönüşümü','Modal transformation',x+p(v('t'))+eq+v('Φ')+v('q')+p(v('t')));

/* 4.4 is taught within 4.5; keep its substitution and domain explicit. */
const dEulerFirst=rule('Euler dönüşümü: z = ln x, x > 0; 𝒟 = d/dz','Euler substitution: z = ln x, x > 0; 𝒟 = d/dz',x+prime('y')+eq+v('𝒟')+y);
const dEulerThird=rule('Euler üçüncü türev dönüşümü (x > 0)','Euler third derivative transformation (x > 0)',pow(x,n(3))+prime('y',3)+eq+v('𝒟')+p(v('𝒟')+minus+n(1))+p(v('𝒟')+minus+n(2))+y);
const iEulerSub=rule('Logaritmik değişkenle integral (x > 0, z = ln x)','Integration in the logarithmic variable (x > 0, z = ln x)',integral(fn('g',fn('ln',x))+f(dx,x))+eq+integral(fn('g',v('z'))+v('d')+v('z')));

/* Kurose & Ross 1.1: Packetization, header overhead, efficiency, and 2-RTT protocol exchange. */
const dNetPktCount=rule('Paket sayısı (F bayt veri, P_data yük)','Packet count (F-byte data, P_data payload)',v('K')+eq+o('⌈')+f(v('F'),sub(v('P'),v('data')))+o('⌉'));
const dNetPktLen=rule('Dolu paket uzunluğu (H bayt başlık)','Full packet size (H-byte header)',v('L')+eq+sub(v('P'),v('data'))+plus+v('H'));
const iNetEff=rule('Protokol verimliliği (η)','Protocol efficiency (η)',v('η')+eq+f(v('F'),v('F')+plus+v('K')+o('·')+v('H')));
const iNetTwoRtt=rule('İki gidiş-dönüşlü Web isteği (Şekil 1.2)','Two-RTT Web exchange (Figure 1.2)',sub(v('T'),v('exchange'))+eq+n(2)+o('·')+v('RTT')+plus+f(sub(v('L'),v('file')),v('R')));

/* Kurose & Ross 1.2: Shared access rate, file transfer time, OC-n optical carrier, and satellite delay. */
const dNetSharedRate=rule('Paylaşımlı erişim hızı (HFC / PON / WiFi)','Shared access rate (HFC / PON / WiFi)',sub(v('R'),v('user'))+eq+f(sub(v('R'),v('down')),sub(v('N'),v('active'))));
const dNetOcSpeed=rule('Optik taşıyıcı hızı (OC-n, Mbps)','Optical carrier speed (OC-n, Mbps)',sub(v('R'),v('OC-n'))+eq+v('n')+o('·')+n('51.8'));
const iNetSatProp=rule('Uydu tek yön yayılma gecikmesi (2h/c)','Satellite one-way propagation delay (2h/c)',sub(v('d'),v('prop,sat'))+o('≈')+f(n(2)+o('·')+v('h'),v('c')));
const iNetTransfer=rule('Dosya aktarım süresi (F MB → 8F Mbit)','File transfer duration (F MB → 8F Mbits)',sub(v('T'),v('transfer'))+eq+f(n(8)+o('·')+sub(v('F'),v('MB')),sub(v('R'),v('eff'))));

/* Kurose & Ross 1.4: Packet delay, store-and-forward pipelining, BDP, and throughput relations. */
const dNetTrans=rule('İletim gecikmesi (L bit, R bps)','Transmission delay (L bits, R bps)',sub(v('d'),v('trans'))+eq+f(v('L'),v('R')));
const dNetProp=rule('Yayılma gecikmesi (d metre, v m/sn)','Propagation delay (d meters, v m/s)',sub(v('d'),v('prop'))+eq+f(v('d'),v('v')));
const dNetNodal=rule('Toplam düğüm gecikmesi','Total nodal delay',sub(v('d'),v('nodal'))+eq+sub(v('d'),v('proc'))+plus+sub(v('d'),v('queue'))+plus+sub(v('d'),v('trans'))+plus+sub(v('d'),v('prop')));
const dNetBdp=rule('Bant genişliği–gecikme çarpımı (BDP)','Bandwidth-delay product (BDP)',v('BDP')+eq+v('R')+o('·')+sub(v('d'),v('prop'))+eq+v('R')+o('·')+f(v('d'),v('v')));
const dNetBitWidth=rule('Bir bitin kablodaki fiziksel boyu','Physical spatial width of one bit',sub(v('w'),v('bit'))+eq+f(v('v'),v('R')));
const iNetSingleHop=rule('N özdeş bağlantıda tek paket (Denklem 1.2)','Single packet across N identical links (Equation 1.2)',sub(v('d'),v('end'))+eq+v('N')+p(sub(v('d'),v('proc'))+plus+f(v('L'),v('R'))+plus+f(v('d'),v('v'))));
const iNetPipeline=rule('N özdeş bağlantıda P paket boru hattı (Pipelining)','Pipelining P packets across N identical links',sub(v('d'),v('end'))+p(v('P')+o(',')+v('N'))+eq+p(v('N')+plus+v('P')+minus+n(1))+f(v('L'),v('R'))+plus+v('N')+f(v('d'),v('v')));
const iNetQueueBurst=rule('Darboğaz yönlendiricide p. paketin kuyruk beklemesi (R₁ > R₂)','Queuing delay of packet p at bottleneck router (R₁ > R₂)',sub(v('d'),v('queue')+o(',')+v('p'))+eq+p(v('p')+minus+n(1))+p(f(v('L'),sub(v('R'),n(2)))+minus+f(v('L'),sub(v('R'),n(1)))));
const iNetThroughput=rule('Darboğaz bağlantı ve uçtan uca verim','Bottleneck link and end-to-end throughput',sub(v('R'),v('end'))+eq+fn('min',sub(v('R'),n(1))+o(',')+sub(v('R'),n(2))+o(',')+o('…')+o(',')+sub(v('R'),v('N'))));
const iNetTrafficIntensity=rule('Trafik yoğunluğu ve kararlı kuyruk koşulu','Traffic intensity and stable queue condition',v('I')+eq+f(v('L')+v('a'),v('R'))+o('<')+n(1));

export const MATH_REFERENCE={
  '1.1':{
    derivative:[dPowerX,dExp,dSin,dCos,dLinear],
    integral:[iPower,iExp,iSin,iCos,iLinear]
  },
  '1.2':{
    derivative:[dPowerX,dExpChain,dLn,dSin,dCos,dProduct,dChain,dImplicit],
    integral:[iPower,iReciprocal,iExp,iSin,iCos,iSub,iFTC]
  },
  '1.4':{
    derivative:[dNetTrans,dNetProp,dNetNodal,dNetBdp,dNetBitWidth],
    integral:[iNetSingleHop,iNetPipeline,iNetQueueBurst,iNetThroughput,iNetTrafficIntensity]
  },
  '2.1':{
    derivative:[dPowerX,dPowerU,dExpChain,dLn,dChain,dProduct,dArctan],
    integral:[iPower,iReciprocal,iLogU,iExp,iSin,iCos,iSub,iArctan,iPartialFrac]
  },
  '2.2':{
    derivative:[dPowerU,dProduct,dQuotient,dChain,dExpChain,dArctan,dImplicit],
    integral:[iPower,iReciprocal,iLogU,iShift,iExp,iSub,iArctan,iPartialFrac]
  },
  '2.3':{
    derivative:[dPowerX,dExpChain,dProduct,dQuotient,dChain,dTotal,dMixed],
    integral:[iPower,iReciprocal,iLogU,iExp,iSub,iPotential]
  },
  '2.4':{
    derivative:[dPowerX,dProduct,dQuotient,dChain,dExpChain,dLn],
    integral:[iPower,iReciprocal,iLogU,iExp,iExpA,iSub,iParts,iLinear]
  },
  '2.5':{
    derivative:[dPowerX,dProduct,dChain,dParametric,dReciprocal,dImplicit],
    integral:[iPower,iReciprocal,iLogU,iExp,iSub,iParts,iArctan]
  },
  '2.6':{
    derivative:[dPowerU,dProduct,dChain,dExpChain,dSin,dCos],
    integral:[iPower,iReciprocal,iExp,iExpA,iSin,iCos,iSub,iRepeated]
  },
  '2.7':{
    derivative:[dProduct,dQuotient,dChain,dExpChain,dLn,dArctan,dImplicit,dParametric],
    integral:[iPower,iReciprocal,iLogU,iExp,iSub,iParts,iPartialFrac,iArctan,iFTC]
  },
  '3.1':{
    derivative:[dPowerX,dExpChain,dLn,dChain,dLinear,dProduct],
    integral:[iPower,iReciprocal,iLogU,iExpA,iSub,iFTC,iLinear]
  },
  '4.1':{
    derivative:[dPowerX,dExpChain,dSin,dCos,dProduct,dChain,dLinear,dOperator],
    integral:[iPower,iExp,iSin,iCos,iRepeated,iSub,iParts,iLinear]
  },
  '4.2':{
    derivative:[dExpChain,dExpLambda,dSin,dCos,dSinh,dCosh,dProduct,dOperator],
    integral:[iPower,iExp,iExpA,iSin,iCos,iSinh,iCosh,iRepeated]
  },
  '4.3':{
    derivative:[dPowerX,dExpChain,dLn,dSin,dCos,dSinh,dCosh,dProduct,dOperator],
    integral:[iPower,iReciprocal,iLogU,iExpA,iSin,iCos,iParts,iInverseD]
  },
  '4.4':{
    derivative:[dPowerX,dLn,dChain,dProduct,dEulerFirst,dEuler,dEulerThird],
    integral:[iPower,iReciprocal,iEulerSub,iExpA,iParts,iRepeated]
  },
  '4.5':{
    derivative:[dPowerX,dExpChain,dExpLambda,dLn,dSin,dCos,dProduct,dChain,dOperator,dEulerFirst,dEuler,dEulerThird],
    integral:[iPower,iReciprocal,iLogU,iExpA,iSin,iCos,iSub,iParts,iInverseD,iLinear,iEulerSub]
  },
  '6.1':{
    derivative:[dLaplacePrime,dLaplaceSecond,dLaplaceParam,dLaplaceShift,dProduct,dQuotient,dChain],
    integral:[iLaplaceDef,iLaplaceExp,iLaplaceSin,iLaplaceCos,iParts,iLinear]
  },
  '6.2':{
    derivative:[dHeavisideShift,dHeavisideDist,dChain,dProduct,dQuotient,dLinear],
    integral:[iHeavisideStep,iHeavisidePulse,iLaplaceDef,iParts,iLinear]
  },
  '6.3':{
    derivative:[dDiracLaplace,dDiracModulated,dHeavisideDist,dChain,dLinear],
    integral:[iDiracArea,iDiracSifting,iHeavisideStep,iLinear]
  },
  '6.4':{
    derivative:[dInverseLinear,dInverseShift,dLaplaceParam,dChain,dLinear],
    integral:[iInverseConvolution,iInversePartialFrac,iParts,iLinear]
  },
  '6.5':{
    derivative:[dLaplacePrime,dLaplaceSecond,dDiracLaplace,dHeavisideShift,dChain,dLinear],
    integral:[iInverseConvolution,iInversePartialFrac,iDiracSifting,iHeavisideStep,iLinear]
  },
  '6.6':{
    derivative:[dLaplacePrime,dLaplaceSecond,dHeavisideShift,dDiracLaplace,dChain,dLinear],
    integral:[iInverseConvolution,iDiracSifting,iHeavisideStep,iLaplaceDef,iLinear]
  },
  '6.7':{
    derivative:[dLaplacePrime,dLaplaceSecond,dLaplaceParam,dLaplaceShift,dHeavisideShift,dDiracLaplace,dInverseLinear],
    integral:[iLaplaceDef,iInverseConvolution,iInversePartialFrac,iDiracArea,iDiracSifting,iHeavisideStep,iLinear]
  },
  '7.1':{
    derivative:[dNewtonRect,dRadialAccel,dAngularAccel,dPolarChain,dStateDerivative,dPolarBalance],
    integral:[iImpulse,iAngularImpulse,iWorkEnergy,iPolarArea,iStateTransition,iDuhamel]
  },
  '7.2':{
    derivative:[dOperatorDet,dCramerOperator,dOperatorShift,dOperatorResonance,dOperator,dLinear],
    integral:[iParamVariation,iInverseOpIntegral,iInverseD,iParts,iLinear]
  },
  '7.3':{
    derivative:[dLaplacePrime,dLaplaceSecond,dHeavisideShift,dLaplaceSystemCramer,dLaplaceResolvent,dLinear],
    integral:[iInverseConvolution,iInversePartialFrac,iHeavisideStep,iStateTransition,iLaplaceDef,iLinear]
  },
  '7.4':{
    derivative:[dMatrixCharEq,dEigenCondition,dJordanChain,dFundamentalMatrixEq,dLinear],
    integral:[iMatrixVariation,iTanIntegral,iModalTransform,iLinear]
  },
  'kurose-ross-8e:1.1':{
    derivative:[dNetPktCount,dNetPktLen],
    integral:[iNetEff,iNetTwoRtt]
  },
  'kurose-ross-8e:1.2':{
    derivative:[dNetSharedRate,dNetOcSpeed],
    integral:[iNetSatProp,iNetTransfer]
  },
  'kurose-ross-8e:1.3':{
    derivative:[
      dNetTrans,
      rule('Bir çerçevede gönderilen paketler','Packets served in one frame',networkCoreFormulas.service),
      rule('Çerçeve sonundaki kuyruk','End-of-frame queue',networkCoreFormulas.queue)
    ],
    integral:[
      rule('Eş devrelere düşen hız','Rate per equal circuit',networkCoreFormulas.division),
      rule('TDM devre hızı','TDM circuit rate',networkCoreFormulas.tdm)
    ]
  },
  'kurose-ross-8e:1.5':{
    derivative:[
      rule('IP datagramı uzunluğu','IP datagram length',layerFormulas.datagram),
      rule('En küçük Ethernet yükü için dolgu','Padding to the minimum Ethernet payload',layerFormulas.padding)
    ],
    integral:[
      rule('FCS dahil Ethernet çerçevesi','Ethernet frame length including FCS',layerFormulas.frame),
      rule('Çerçevede uygulama verisi payı','Application data fraction of a frame',layerFormulas.fraction)
    ]
  },
  'kurose-ross-8e:1.6':{
    derivative:[rule('Tamamlanan meşru talep oranı','Legitimate completion fraction',defenseFraction)],
    integral:[rule('Boş kapasite = toplam − meşgul','Free capacity = total minus occupied',n(100)+minus+n(60)+eq+n(40))]
  },
  'kurose-ross-8e:1.7':{
    derivative:[rule('İki olay arasındaki takvim yılı farkı','Calendar-year gap between two events',yearGap)],
    integral:[rule('1974 yaklaşımından 1983 ARPANET geçişine','From the 1974 proposal to the 1983 transition',protocolGap)]
  },
  'kurose-ross-8e:1.8':{
    derivative:[rule('Çerçeve baytını bite çevir','Convert frame bytes to bits',bits),dNetTrans,dNetProp],
    integral:[rule('İlk varış (bekleme ve işleme yok)','First arrival without queueing or processing',first),iNetThroughput]
  },
  'kurose-ross-8e:2.1':{
    derivative:[rule('İstemci–sunucu süre alt sınırı','Client–server lower bound',cs)],
    integral:[rule('P2P süre alt sınırı','P2P lower bound',p2p)]
  },
  'kurose-ross-8e:2.2':{
    derivative:[
      rule('Kalıcı olmayan HTTP (seri, bağlantılar art arda)','Non-persistent HTTP (serial connections)',sub(v('T'),v('non-serial'))+eq+n(2)+o('·')+p(n(1)+plus+v('N'))+o('·')+v('RTT')+plus+f(sub(v('L'),v('total')),v('R'))),
      rule('Kalıcı ardışık olmayan HTTP (N nesne)','Persistent HTTP without pipelining (N objects)',sub(v('T'),v('persist-seq'))+eq+p(n(2)+plus+v('N'))+o('·')+v('RTT')+plus+f(sub(v('L'),v('total')),v('R'))),
      rule('Kalıcı ardışık (pipelined) HTTP','Persistent pipelined HTTP',sub(v('T'),v('pipelined'))+eq+n(3)+o('·')+v('RTT')+plus+f(sub(v('L'),v('total')),v('R'))),
      rule('HTTP/2 serpiştirilmiş küçük nesne bitişi (N küçük nesne, F çerçeve)','HTTP/2 interleaved finish (N small objects, F frames)',sub(v('F'),v('h2,small'))+eq+n(2)+o('·')+v('N'))
    ],
    integral:[
      rule('Kurumsal erişim trafiği yoğunluğu','Institutional access traffic intensity',v('ρ')+eq+p(n(1)+minus+v('h'))+o('·')+f(v('a')+o('·')+sub(v('L'),v('obj')),v('R'))+o('<')+n(1)),
      rule('Web önbelleği ağırlıklı ortalama gecikmesi','Web cache weighted average delay',sub(v('T'),v('avg'))+eq+v('h')+o('·')+sub(v('T'),v('LAN'))+plus+p(n(1)+minus+v('h'))+o('·')+sub(v('T'),v('miss')))
    ]
  },
  'kurose-ross-8e:2.3':{
    derivative:[
      rule('7-bit ASCII Base64 SMTP yükü','7-bit ASCII Base64 SMTP payload',sub(v('L'),v('SMTP'))+eq+sub(v('L'),v('hdr'))+plus+n(4)+o('·')+o('⌈')+f(sub(v('L'),v('bin')),n(3))+o('⌉')),
      rule('Kalıcı SMTP oturumu (k ileti)','Persistent SMTP session (k messages)',sub(v('T'),v('SMTP'))+p(v('k'))+eq+p(n(2)+plus+n(3)+v('k'))+o('·')+v('RTT')+plus+v('k')+o('·')+f(sub(v('L'),v('SMTP')),v('R')))
    ],
    integral:[
      rule('Base64 boyut genişleme oranı (4/3 ≈ +33,3%)','Base64 size expansion ratio (4/3 ≈ +33.3%)',f(sub(v('L'),v('Base64')),sub(v('L'),v('bin')))+o('≈')+f(n(4),n(3)))
    ]
  },
  'kurose-ross-8e:2.4':{
    derivative:[
      rule('DNS sorgu + yanıt mesaj sayısı (H_servers dış sunucu)','DNS query + reply message count (H_servers external hops)',sub(v('N'),v('msg'))+eq+n(2)+o('·')+p(n(1)+plus+sub(v('H'),v('servers')))),
      rule('Toplam DNS + HTTP ilk nesne gecikmesi','Total DNS + single-object HTTP latency',sub(v('T'),v('total'))+eq+sub(v('T'),v('DNS'))+plus+n(2)+o('·')+sub(v('RTT'),n(0)))
    ],
    integral:[
      rule('Kaynak Kaydı dörtlüsü (Name, Value, Type, TTL)','Resource Record four-tuple (Name, Value, Type, TTL)',p(v('Name')+o(',')+v('Value')+o(',')+v('Type')+o(',')+v('TTL')))
    ]
  },
  'kurose-ross-8e:2.5':{
    derivative:[
      rule('İstemci–sunucu dağıtım süresi (Denklem 2.1)','Client–server distribution time (Equation 2.1)',cs),
      rule('P2P dağıtım süresi (Denklem 2.3)','P2P distribution time (Equation 2.3)',p2p)
    ],
    integral:[
      rule('Tam örgü (Mesh) overlay kenar sayısı (P25)','Full-mesh overlay edge count (P25)',v('E')+eq+f(v('N')+p(v('N')+minus+n(1)),n(2)))
    ]
  },
  'kurose-ross-8e:2.6':{
    derivative:[
      rule('Video depolama / trafik boyutu','Video storage / traffic size',sub(v('S'),v('video'))+eq+f(sub(v('R'),v('vid'))+o('·')+v('T'),n(8)))
    ],
    integral:[
      rule('DASH birleşik (N²) vs ayrı (2N) dosya (P27)','DASH muxed (N²) vs. separate (2N) files (P27)',sub(v('F'),v('muxed'))+eq+pow(v('N'),n(2))+o(' vs ')+sub(v('F'),v('sep'))+eq+n(2)+v('N'))
    ]
  },
  'kurose-ross-8e:2.7':{
    derivative:[
      rule('n eşzamanlı istemcide TCP sunucu soketi (R26)','TCP server sockets for n concurrent clients (R26)',sub(v('N'),v('TCP'))+eq+n(1)+plus+v('n'))
    ],
    integral:[
      rule('n eşzamanlı istemcide UDP sunucu soketi (R26)','UDP server sockets for n concurrent clients (R26)',sub(v('N'),v('UDP'))+eq+n(1))
    ]
  },
  'kurose-ross-8e:2.8':{
    derivative:[
      rule('Uçtan uca DNS + HTTP sayfa gecikmesi','End-to-end DNS + HTTP page latency',sub(v('T'),v('total'))+eq+sub(v('T'),v('DNS'))+plus+sub(v('T'),v('HTTP')))
    ],
    integral:[
      rule('İstemci–sunucu dosya dağıtım sınırı','Client–server distribution bound',cs),
      rule('P2P dosya dağıtım sınırı','P2P distribution bound',p2p)
    ]
  },
  'kurose-ross-8e:3.1':{
    derivative:[
      rule('Haftalık tek yön mektup sayısı (Ann & Bill)','One-way weekly letters (Ann & Bill)',v('M')+eq+v('k')+v('×')+v('k'))
    ],
    integral:[
      rule('Segment sayısı','Segment count',sub(v('N'),v('seg'))+eq+v('⌈')+v('L')+v('/')+v('MSS')+v('⌉'))
    ]
  },
  'kurose-ross-8e:3.2':{
    derivative:[
      rule('16 bitlik toplam port sayısı','Total 16-bit port count',sub(v('N'),v('port'))+eq+n(2)+v('^16')+eq+n(65536))
    ],
    integral:[
      rule('UDP 2-li soket anahtarı','UDP 2-tuple socket key',v('(')+sub(v('IP'),v('dst'))+v(', ')+sub(v('port'),v('dst'))+v(')'))
    ]
  },
  'kurose-ross-8e:3.3':{
    derivative:[
      rule('UDP segment toplam uzunluğu','UDP total segment length',sub(v('L'),v('UDP'))+eq+n(8)+plus+sub(v('L'),v('data')))
    ],
    integral:[
      rule('TCP’ye göre başlık tasarrufu','Header savings vs. TCP',v('ΔH')+eq+n(20)+v('−')+n(8)+eq+n(12))
    ]
  },
  'kurose-ross-8e:3.4':{
    derivative:[
      rule('Boru hattı gönderici kullanım oranı','Pipelined sender utilization',sub(v('U'),v('sender'))+eq+f(v('N')+v('·')+f(v('L'),v('R')),v('RTT')+plus+f(v('L'),v('R'))))
    ],
    integral:[
      rule('Selective Repeat pencere sınırı','Selective Repeat window bound',n(2)+v('N')+v('≤')+v('k'))
    ]
  },
  'kurose-ross-8e:3.5':{
    derivative:[
      rule('TCP zaman aşımı aralığı','TCP timeout interval',v('Timeout')+eq+v('EstimatedRTT')+plus+n(4)+v('·')+v('DevRTT'))
    ],
    integral:[
      rule('Alıcı akış penceresi (rwnd)','Receive window (rwnd)',v('rwnd')+eq+v('RcvBuffer')+v('−')+v('Buffered'))
    ]
  },
  'kurose-ross-8e:3.6':{
    derivative:[
      rule('İki göndericili pay sınırı','Two-sender goodput cap',sub(v('λ'),v('out'))+v('≤')+f(v('R'),n(2)))
    ],
    integral:[
      rule('Tekrarlı yük ilişkisi','Offered load with retransmissions',v('λ′')+v('≥')+v('λ'))
    ]
  },
  'kurose-ross-8e:3.7':{
    derivative:[
      rule('TCP testere ortalama verimi','TCP sawtooth avg throughput',v('T')+eq+f(n('0.75')+v('·')+v('W'),v('RTT')))
    ],
    integral:[
      rule('Kayıp tabanlı TCP verimi','Loss-based TCP throughput',v('T')+eq+f(n('1.22')+v('·')+v('MSS'),v('RTT')+v('·')+v('√L')))
    ]
  },
  'kurose-ross-8e:3.8':{
    derivative:[
      rule('QUIC yeni bağlantı kurulumu','QUIC new connection setup',sub(v('T'),v('QUIC'))+eq+n(1)+v('·')+v('RTT'))
    ],
    integral:[
      rule('TCP + TLS kurulum farkı','TCP + TLS setup overhead',sub(v('T'),v('TCP+TLS'))+eq+n(2)+v('·')+v('RTT'))
    ]
  },
  'kurose-ross-8e:3.9':{
    derivative:[
      rule('TCP etkin gönderim penceresi','TCP effective send window',v('W')+eq+v('min(cwnd, rwnd)'))
    ],
    integral:[
      rule('Selective Repeat pencere sınırı','Selective Repeat window bound',n(2)+v('N')+v('≤')+v('k'))
    ]
  },
  'kurose-ross-8e:4.1':{
    derivative:[
      rule('Veri düzlemi zaman ölçeği','Data plane timescale',sub(v('t'),v('fwd'))+v('∼')+v('ns'))
    ],
    integral:[
      rule('Denetim düzlemi zaman ölçeği','Control plane timescale',sub(v('t'),v('route'))+v('∼')+v('ms–s'))
    ]
  },
  'kurose-ross-8e:4.2':{
    derivative:[
      rule('Modern yönlendirici tampon boyutu','Modern router buffer sizing',v('B')+eq+f(v('RTT')+v('·')+v('C'),v('√N')))
    ],
    integral:[
      rule('WFQ garanti bant genişliği payı','WFQ guaranteed bandwidth share',sub(v('R'),v('i'))+eq+f(sub(v('w'),v('i')),v('∑w'))+v('·')+v('C'))
    ]
  },
  'kurose-ross-8e:4.3':{
    derivative:[
      rule('CIDR /x toplam adres sayısı','CIDR /x total addresses',sub(v('N'),v('addr'))+eq+n(2)+v('^(32−x)'))
    ],
    integral:[
      rule('Kullanılabilir host adresi','Usable host addresses',sub(v('N'),v('host'))+eq+n(2)+v('^(32−x)')+v('−')+n(2))
    ]
  },
  'kurose-ross-8e:4.4':{
    derivative:[
      rule('OpenFlow kural önceliği','OpenFlow rule priority',v('match')+v('⇒')+v('max(priority)'))
    ],
    integral:[
      rule('Akış tablosu temel sütunları','Flow table core columns',v('Match')+plus+v('Action')+plus+v('Counters'))
    ]
  },
  'kurose-ross-8e:4.5':{
    derivative:[
      rule('İnternet kum saati ince beli','Internet hourglass thin waist',v('L3')+eq+v('IP'))
    ],
    integral:[
      rule('NAT katman kapsamı','NAT layer scope',v('NAT')+eq+v('L3')+plus+v('L4'))
    ]
  },
  'kurose-ross-8e:4.6':{
    derivative:[
      rule('CIDR /x toplam adres','CIDR /x total addresses',sub(v('N'),v('addr'))+eq+n(2)+v('^(32−x)'))
    ],
    integral:[
      rule('Modern tampon kuralı','Modern buffer rule',v('B')+eq+f(v('RTT')+v('·')+v('C'),v('√N')))
    ]
  },
  'kurose-ross-8e:5.1':{
    derivative:[
      rule('Denetim düzlemi','Control plane',v('Control')+eq+v('Per-Router / SDN'))
    ],
    integral:[
      rule('Tablo köprüsü','Table bridge',v('Control')+v('→')+v('Table')+v('→')+v('Data'))
    ]
  },
  'kurose-ross-8e:5.2':{
    derivative:[
      rule('Bellman-Ford denklemi','Bellman-Ford equation',sub(v('d'),v('x'))+v('(y)')+eq+v('min{c(x,v)+')+sub(v('d'),v('v'))+v('(y)}'))
    ],
    integral:[
      rule('Dijkstra karmaşıklığı','Dijkstra complexity',v('O(n²)')+v(' / ')+v('O(n log n)'))
    ]
  },
  'kurose-ross-8e:5.3':{
    derivative:[
      rule('OSPF ters bant genişliği','OSPF inverse bandwidth cost',v('Cost')+eq+f(sub(v('BW'),v('ref')),v('BW')))
    ],
    integral:[
      rule('OSPF taşıma katmanı','OSPF encapsulation',v('OSPF')+eq+v('IP proto 89'))
    ]
  },
  'kurose-ross-8e:5.4':{
    derivative:[
      rule('BGP seçim sırası','BGP selection order',v('LP')+v('→')+v('AS-PATH')+v('→')+v('Hot-Potato'))
    ],
    integral:[
      rule('BGP oturum portu','BGP session port',v('BGP')+eq+v('TCP 179'))
    ]
  },
  'kurose-ross-8e:5.5':{
    derivative:[
      rule('OpenFlow portu','OpenFlow port',v('OpenFlow')+eq+v('TCP 6653'))
    ],
    integral:[
      rule('SDN katmanları','SDN layers',v('Apps')+v('↔')+v('State')+v('↔')+v('OpenFlow'))
    ]
  },
  'kurose-ross-8e:5.6':{
    derivative:[
      rule('Ping ICMP kodları','Ping ICMP codes',v('Req: 8/0')+v(' · ')+v('Rep: 0/0'))
    ],
    integral:[
      rule('Traceroute ICMP kodları','Traceroute ICMP codes',v('Hop: 11/0')+v(' · ')+v('End: 3/3'))
    ]
  },
  'kurose-ross-8e:5.7':{
    derivative:[
      rule('SNMP portları','SNMP ports',v('Poll: UDP 161')+v(' · ')+v('Trap: 162'))
    ],
    integral:[
      rule('NETCONF / YANG taşıması','NETCONF / YANG transport',v('SSH/TLS')+v(' + ')+v('XML RPC'))
    ]
  },
  'kurose-ross-8e:5.8':{
    derivative:[
      rule('Bellman-Ford denklemi','Bellman-Ford equation',sub(v('d'),v('x'))+v('(y)')+eq+v('min{c(x,v)+')+sub(v('d'),v('v'))+v('(y)}'))
    ],
    integral:[
      rule('BGP seçim sırası','BGP selection order',v('LP')+v('→')+v('AS-PATH')+v('→')+v('Hot-Potato'))
    ]
  },
  'kurose-ross-8e:6.1':{
    derivative:[
      rule('Bağ katmanı veri birimi','Link-layer data unit',v('L2')+eq+v('Frame'))
    ],
    integral:[
      rule('Bağ katmanı donanımı','Link-layer hardware',v('NIC')+eq+v('Framing + MAC + CRC'))
    ]
  },
  'kurose-ross-8e:6.2':{
    derivative:[
      rule('CRC temel denklemi','CRC core equation',v('D·2^r ⊕ R')+eq+v('n·G'))
    ],
    integral:[
      rule('CRC kalan uzunluğu','CRC remainder length',v('r')+eq+v('|G| − 1'))
    ]
  },
  'kurose-ross-8e:6.3':{
    derivative:[
      rule('Slotted / Pure ALOHA maks.','Slotted / Pure ALOHA max',v('1/e ≈ 0.37')+v(' · ')+v('1/2e ≈ 0.18'))
    ],
    integral:[
      rule('CSMA/CD verimliliği','CSMA/CD efficiency',v('η')+eq+f(n(1),n(1)+plus+n(5)+v('·')+f(sub(v('d'),v('prop')),sub(v('d'),v('trans')))))
    ]
  },
  'kurose-ross-8e:6.4':{
    derivative:[
      rule('MAC adres uzunluğu','MAC address length',v('MAC')+eq+v('48 bit'))
    ],
    integral:[
      rule('802.1Q VLAN etiketi','802.1Q VLAN tag',v('Tag')+eq+v('4 B (12-bit VID)'))
    ]
  },
  'kurose-ross-8e:6.5':{
    derivative:[
      rule('MPLS başlık boyutu','MPLS header size',v('MPLS')+eq+v('32 bit (20-bit Label)'))
    ],
    integral:[
      rule('MPLS katman konumu','MPLS layer position',v('L2')+v(' → ')+v('MPLS')+v(' → ')+v('L3'))
    ]
  },
  'kurose-ross-8e:6.6':{
    derivative:[
      rule('Clos paralel yol','Clos multipath',v('Tier-2')+v(' × ')+v('Tier-1'))
    ],
    integral:[
      rule('Aşırı abonelik hedefi','Oversubscription target',v('Clos')+eq+v('1 : 1'))
    ]
  },
  'kurose-ross-8e:6.7':{
    derivative:[
      rule('Web isteği protokol sırası','Web request protocol order',v('DHCP→ARP→DNS→TCP→HTTP'))
    ],
    integral:[
      rule('DNS çerçevesi adresleri','DNS frame addresses',v('IP: DNS')+v(' · ')+v('MAC: Gateway'))
    ]
  },
  'kurose-ross-8e:6.8':{
    derivative:[
      rule('CRC temel denklemi','CRC core equation',v('D·2^r ⊕ R')+eq+v('n·G'))
    ],
    integral:[
      rule('CSMA/CD verimliliği','CSMA/CD efficiency',v('η')+eq+f(n(1),n(1)+plus+n(5)+v('·')+f(sub(v('d'),v('prop')),sub(v('d'),v('trans')))))
    ]
  },
  'kurose-ross-8e:7.1':{
    derivative:[
      rule('Kablosuz eksenleri','Wireless taxonomy axes',v('Hops')+v(' × ')+v('Infrastructure'))
    ],
    integral:[
      rule('Altyapı erişimi','Infrastructure access',v('Host')+v(' ↔ ')+v('Base Station'))
    ]
  },
  'kurose-ross-8e:7.2':{
    derivative:[
      rule('CDMA çözme formülü','CDMA decoding formula',sub(v('d'),v('i'))+eq+f(n(1),v('M'))+v(' Σ Z·c'))
    ],
    integral:[
      rule('CDMA ortogonallik','CDMA orthogonality',sub(v('c'),n(1))+v(' · ')+sub(v('c'),n(2))+eq+n(0))
    ]
  },
  'kurose-ross-8e:7.3':{
    derivative:[
      rule('802.11 çerçeve önceliği','802.11 ACK priority',v('SIFS')+v(' < ')+v('DIFS'))
    ],
    integral:[
      rule('802.11 adres alanları','802.11 address fields',v('A1:AP')+v(' · ')+v('A2:H1')+v(' · ')+v('A3:R1'))
    ]
  },
  'kurose-ross-8e:7.4':{
    derivative:[
      rule('4G GTP tünellemesi','4G GTP tunneling',v('eNodeB')+v(' ↔ ')+v('S-GW')+v(' ↔ ')+v('P-GW'))
    ],
    integral:[
      rule('5G çekirdek ayrışımı','5G core disaggregation',v('MME')+v(' → ')+v('AMF + SMF'))
    ]
  },
  'kurose-ross-8e:7.5':{
    derivative:[
      rule('Dolaylı gecikme','Indirect delay',sub(v('D'),v('ind'))+eq+sub(v('d'),v('CH'))+plus+sub(v('d'),v('HV')))
    ],
    integral:[
      rule('Üçgen cezası','Triangle penalty',v('Δ')+eq+sub(v('D'),v('ind'))+v(' − ')+sub(v('d'),v('CV')))
    ]
  },
  'kurose-ross-8e:7.6':{
    derivative:[
      rule('4G devir tüneli','4G handover tunnel',v('Source')+v(' → X2 → ')+v('Target'))
    ],
    integral:[
      rule('S-GW yol değişimi','S-GW path switch',v('Target')+v(' → MME → ')+v('S-GW'))
    ]
  },
  'kurose-ross-8e:7.7':{
    derivative:[
      rule('Kablosuz kurtarma','Wireless recovery',v('ARQ / HARQ')+v(' → ')+v('cwnd'))
    ],
    integral:[
      rule('Bölünmüş bağlantı riski','Split-connection risk',v('Base Station ACK')+v(' ≠ ')+v('End-to-End'))
    ]
  },
  'kurose-ross-8e:7.8':{
    derivative:[
      rule('CDMA çözme formülü','CDMA decoding formula',sub(v('d'),v('i'))+eq+f(n(1),v('M'))+v(' Σ Z·c'))
    ],
    integral:[
      rule('802.11 çerçeve önceliği','802.11 ACK priority',v('SIFS')+v(' < ')+v('DIFS'))
    ]
  },
  'kurose-ross-8e:8.1':{
    derivative:[
      rule('Gizlilik şifrelemesi','Confidentiality encryption',v('c')+eq+sub(v('K'),v('S'))+v('(m)'))
    ],
    integral:[
      rule('Bütünlük etiketi','Integrity tag',v('MAC')+eq+v('H(m + s)'))
    ]
  },
  'kurose-ross-8e:8.2':{
    derivative:[
      rule('RSA modülü ve totient','RSA modulus and totient',v('n')+eq+v('p·q')+v(' , ')+v('z')+eq+v('(p−1)(q−1)'))
    ],
    integral:[
      rule('RSA şifreleme ve çözme','RSA encrypt and decrypt',v('c')+eq+v('mᵉ mod n')+v(' , ')+v('e·d mod z')+eq+n(1))
    ]
  },
  'kurose-ross-8e:8.3':{
    derivative:[
      rule('Dijital imza oluşturma','Digital signature creation',v('Sig')+eq+v('K⁻_A(H(m))'))
    ],
    integral:[
      rule('Dijital imza doğrulama','Digital signature check',v('K⁺_A(Sig)')+eq+v('H(m)'))
    ]
  },
  'kurose-ross-8e:8.4':{
    derivative:[
      rule('ap4.0 Nonce yanıtı','ap4.0 Nonce response',v('Alice → Bob: ')+v('K_A-B(R)'))
    ],
    integral:[
      rule('Açık anahtarlı doğrulama','Public-key auth',v('K⁺_A(K⁻_A(R))')+eq+v('R'))
    ]
  },
  'kurose-ross-8e:8.5':{
    derivative:[
      rule('PGP tam güvenlik paketi','Full PGP bundle',v('K_S(m + K⁻_A(H(m))) + K⁺_B(K_S)'))
    ],
    integral:[
      rule('PGP anahtar sayısı','PGP key count',v('3: K⁻_A, K_S, K⁺_B'))
    ]
  },
  'kurose-ross-8e:8.6':{
    derivative:[
      rule('TLS 4 simetrik anahtar','TLS 4 symmetric keys',v('E_c, M_c, E_s, M_s'))
    ],
    integral:[
      rule('TLS kayıt doğrulaması','TLS record MAC',v('MAC(M, data + seq#)'))
    ]
  },
  'kurose-ross-8e:8.7':{
    derivative:[
      rule('IPsec ESP tünel kipi','IPsec ESP tunnel mode',v('Outer IP | ESP | Enc(Inner IP + Data) | Auth'))
    ],
    integral:[
      rule('Çift yönlü VPN SA sayısı','Bidirectional VPN SAs',v('2 SA (R1→R2, R2→R1)'))
    ]
  },
  'kurose-ross-8e:8.8':{
    derivative:[
      rule('802.11i anahtar türetimi','802.11i key hierarchy',v('EAP → PMK → 4-Way → PTK'))
    ],
    integral:[
      rule('4G/5G AKA doğrulama','4G/5G AKA check',v('UE: AUTN · MME: RES == XRES'))
    ]
  },
  'kurose-ross-8e:8.9':{
    derivative:[
      rule('Durumlu filtre kuralı','Stateful filter rule',v('ACK=1 ∧ Active Table → Allow'))
    ],
    integral:[
      rule('IDS ve IPS farkı','IDS vs IPS role',v('IDS: Alert · IPS: Drop/Block'))
    ]
  },
  'kurose-ross-8e:8.10':{
    derivative:[
      rule('RSA ters bağıntısı','RSA inverse relation',v('e·d mod (p−1)(q−1)')+eq+n(1))
    ],
    integral:[
      rule('Katmanlı güvenlik özeti','Layered security stack',v('PGP · TLS · IPsec · 802.11i/AKA · FW'))
    ]
  },
  '7.5':{
    derivative:[dProduct,dExpChain,dSin,dCos,dOperatorDet,dCramerOperator,dLaplacePrime,dLaplaceSecond,dHeavisideShift,dDiracLaplace,dJordanChain,dFundamentalMatrixEq],
    integral:[iExpA,iParts,iInversePartialFrac,iInverseConvolution,iMatrixVariation,iStateTransition]
  }
};

export function getMathReference(section,lang='tr',lessonId=null){
  const entry=(lessonId&&MATH_REFERENCE[lessonId])||MATH_REFERENCE[section];
  if(!entry)return null;
  const localize=list=>list.map(item=>({label:pickLang(item.label,lang),math:item.math}));
  return {derivative:localize(entry.derivative),integral:localize(entry.integral)};
}
