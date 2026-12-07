var show = document.getElementById("show");
show.addEventListener("change", show_change);

var extract_but = document.getElementById("extract_but");
extract_but.addEventListener("click", extract);

var trans_but = document.getElementById("trans_but");
trans_but.addEventListener("click", trans);
trans_but.disabled = true;

var recup_but = document.getElementById("recup_but");
recup_but.addEventListener("click", recup);
recup_but.disabled = true;

var ajout_but = document.getElementById("ajout_but");
ajout_but.addEventListener("click", ajout);
ajout_but.disabled = true;

var init_but = document.getElementById("init_but");
init_but.addEventListener("click", init);

var ajout_input = document.getElementById("ajout_input");
ajout_input.addEventListener("input", ajout_change);
var ajout = 5;
ajout_input.value = 5;
ajout_input.disabled = true;

var solivol_input = document.getElementById("solivol_input");
solivol_input.addEventListener("input", solivol_change);
var solivol = 5;
solivol_input.value = 5;

var solevol_input = document.getElementById("solevol_input");
solevol_input.addEventListener("input", solevol_change);
var solevol = 5;
solevol_input.value = 5;

var soliconc_input = document.getElementById("soliconc_input");
soliconc_input.addEventListener("input", soliconc_change);
var soliconc = 20;
soliconc_input.value = 20;

var soleconc = 0;

var lambda_input = document.getElementById("lambda_input");
lambda_input.addEventListener("input", lambda_change);
var lambda = 0.5;
lambda_input.value = 0.5;

var deni_input = document.getElementById("deni_input");
deni_input.addEventListener("input", deni_change);
var deni = 1;
deni_input.value = 1;

var dene_input = document.getElementById("dene_input");
dene_input.addEventListener("input", dene_change);
var dene = 2;
dene_input.value = 2;

var q_input = document.getElementById("q_input");
var qini = 100;
q_input.value = qini;
q_input.disabled = true;

var rotate_ampoule = false;
var sens;
var n;
var ampoule, solb, solh, solbvol, solhvol, solbconc, solhconc, solbcol, solhcol, solbamp, solhamp, solbpoints, solhpoints, becherh, becherb, liqbechh, liqbechb
var amp_center = view.center.x * 0.75;
var amp_top = view.size.height / 20;
var amp_w = view.size.width / 8;
var amp_bot = view.size.height - amp_top;
var bech_center = view.center.x * 1.25;
var bech_h = view.size.height / 3;
var bech_w = view.size.width / 7;
var bechhvol = 0, bechbvol = 0, bechhconc = 0, bechbconc = 0, bechhcol, bechbcol
var niveau = [];
var solhid = "i";
var solbid = "e";
var textgroup = new Group();
var first_extraction = true;
var nbgradh = 20;
var gradh;
var nbgradb = 20;
var gradb;

verify_den();
draw_ampoule();
calc_vol();
draw_solh();
ponctuate_solh();
draw_solb();
ponctuate_solb();
draw_bechb(); draw_bechh();
draw_text()

function draw_ampoule() {
    ampoule = new Path(new Point(amp_center - amp_w / 4, amp_top));
    ampoule.add(new Point(amp_center - amp_w / 4, amp_top + amp_bot / 12));
    ampoule.arcBy(new Point(-amp_w / 2, amp_bot / 6), new Point(0, amp_bot / 6 * 2))
    ampoule.add(new Point(amp_center - amp_w / 4, amp_bot - amp_top));
    ampoule.add(new Point(amp_center, amp_bot));
    ampoule.add(new Point(amp_center + amp_w / 4, amp_bot - amp_top));
    ampoule.add(new Point(amp_center + amp_w / 4, amp_top + amp_bot * 5 / 12));
    ampoule.arcBy(new Point(amp_w / 2, -amp_bot / 6), new Point(0, -amp_bot / 6 * 2))
    ampoule.add(new Point(amp_center + amp_w / 4, amp_top));
    ampoule.closed = true;
    ampoule.strokeColor = "black";
    ampoule.applyMatrix = false;
}

function draw_bechh() {
    becherh = new Path(new Point(bech_center - bech_w / 2, amp_top));
    becherh.lineBy(0, bech_h);
    becherh.lineBy(bech_w, 0);
    becherh.lineBy(0, -bech_h);
    becherh.strokeColor = "black";
    if (bechhvol >= nbgradh) { nbgradh = Math.floor(bechhvol / 10) * 10 + 10 }
    gradh = new Group();
    var c = 1;
    for (var y = becherh.bounds.y + becherh.bounds.height; y > becherh.bounds.y; y = y - becherh.bounds.height / nbgradh * 5) {
        if (c % 2 != 0) { thick = 15 } else { thick = 5 }
        gradh.addChild(new Path(new Point(becherh.bounds.x, y), new Point(becherh.bounds.x + thick, y)));
        c = c + 1
    }
    gradh.strokeColor = "black"
}

function draw_bechb() {
    becherb = new Path(new Point(bech_center - bech_w / 2, bech_h * 2 - amp_top));
    becherb.lineBy(0, bech_h);
    becherb.lineBy(bech_w, 0);
    becherb.lineBy(0, -bech_h);
    becherb.strokeColor = "black";
    if (bechbvol >= nbgradb) { nbgradb = Math.floor(bechbvol / 10) * 10 + 10 }
    gradb = new Group();
    var c = 1;
    for (var y = becherb.bounds.y + becherb.bounds.height; y > becherb.bounds.y; y = y - becherb.bounds.height / nbgradb * 5) {
        if (c % 2 != 0) { thick = 15 } else { thick = 5 }
        gradb.addChild(new Path(new Point(becherb.bounds.x, y), new Point(becherb.bounds.x + thick, y)));
        c = c + 1
    }
    gradb.strokeColor = "black";
}


function calc_vol() {
    niveau[0] = amp_bot;
    for (solvol = 1; solvol <= 25; solvol = solvol + 1) {
        for (a = niveau[solvol - 1]; a > amp_top; a = a - 1) {
            sol = new Path(new Point(0, amp_top + a), new Point(0, amp_bot), new Point(view.size.width, amp_bot), new Point(view.size.width, amp_top + a));
            sol.closed = true;
            sol.visible = false;
            solamp = ampoule.intersect(sol);
            solamp.visible = false;
            volume = Math.abs(solamp.area / ampoule.area * 25)
            if (volume >= solvol) {
                niveau[solvol] = a;
                break
            }
        }
    }
}

function draw_solb() {
    solb = new Path(new Point(0, amp_top + niveau[solbvol]), new Point(0, amp_bot), new Point(view.size.width, amp_bot), new Point(view.size.width, amp_top + niveau[solbvol]));
    solb.closed = true;
    solbamp = ampoule.intersect(solb);
    solbamp.visible = true;
    solbamp.fillColor = solbcol;
    solbamp.strokeColor = solbcol;
    ampoule.bringToFront();
}

function draw_solh() {
    solh = new Path(new Point(0, amp_top + niveau[solbvol]), new Point(0, amp_top + niveau[solbvol + solhvol]), new Point(view.size.width, amp_top + niveau[solbvol + solhvol]), new Point(view.size.width, amp_top + niveau[solbvol]));
    solh.closed = true;
    solh.visible = false;
    solhamp = ampoule.intersect(solh);
    solhamp.visible = true;
    solhamp.fillColor = solhcol;
    solhamp.strokeColor = solhcol;
    ampoule.bringToFront();
}


function ponctuate_solb() {
    var b = solbamp.bounds;
    solbpoints = new Group();
    solbpoints.bringToFront();
    if (solbconc === 0) { return }
    var a = 0;
    while (a < solbconc * solbvol) {
        var point = new Point(b.width, b.height) * Point.random() + new Point(b.x, b.y);
        c = new Path.Circle(point, 0.5);
        if (!solbamp.contains(c.bounds.topLeft) || !solbamp.contains(c.bounds.topRight) || !solbamp.contains(c.bounds.bottomLeft) || !solbamp.contains(c.bounds.bottomRight)) {
            c.remove()
        } else {
            solbpoints.addChild(c);
            a = a + 1
        }
    }
    solbpoints.strokeColor = "red"
}

function ponctuate_solh() {
    var b = solhamp.bounds;
    solhpoints = new Group();
    solhpoints.bringToFront();
    if (solhconc === 0) { return }
    var a = 0;
    while (a < solhconc * solhvol) {
        var point = new Point(b.width, b.height) * Point.random() + new Point(b.x, b.y);
        c = new Path.Circle(point, 0.5);
        if (!solhamp.contains(c.bounds.topLeft) || !solhamp.contains(c.bounds.topRight) || !solhamp.contains(c.bounds.bottomLeft) || !solhamp.contains(c.bounds.bottomRight)) {
            c.remove()
        } else {
            solhpoints.addChild(c);
            a = a + 1
        }
    }
    solhpoints.strokeColor = "red"

}

function ponctuate_bechh() {
    if (bechhconc === 0) { return }
    var b = liqbechh.bounds;
    bechhpoints = new Group();
    var a = 0;
    while (a <= bechhconc * bechhvol) {
        var point = new Point(b.width, b.height) * Point.random() + new Point(b.x, b.y);
        c = new Path.Circle(point, 0.5);
        if (!liqbechh.contains(c.bounds.topLeft) || !liqbechh.contains(c.bounds.topRight) || !liqbechh.contains(c.bounds.bottomLeft) || !liqbechh.contains(c.bounds.bottomRight)) {
            c.remove()
        } else {
            bechhpoints.addChild(c); a = a + 1
        }

    }
    bechhpoints.strokeColor = "red";
    becherh.bringToFront();
    gradh.bringToFront()
}

function ponctuate_bechb() {
    if (bechbconc === 0) { return }
    var b = liqbechb.bounds;
    bechbpoints = new Group();
    var a = 0;
    while (a <= bechbconc * bechbvol) {
        var point = new Point(b.width, b.height) * Point.random() + new Point(b.x, b.y);
        c = new Path.Circle(point, 0.5);
        if (!liqbechb.contains(c.bounds.topLeft) || !liqbechb.contains(c.bounds.topRight) || !liqbechb.contains(c.bounds.bottomLeft) || !liqbechb.contains(c.bounds.bottomRight)) {
            c.remove()
        } else {
            bechbpoints.addChild(c); a = a + 1
        }
    }
    bechbpoints.strokeColor = "red";
    becherb.bringToFront();
    gradb.bringToFront()
}

function fill_bechh() {
    f = bechhvol / nbgradh * bech_h;
    liqbechh = new Path(new Point(bech_center - bech_w / 2, bech_h + amp_top));
    liqbechh.lineBy(0, -f);
    liqbechh.lineBy(bech_w, 0);
    liqbechh.lineBy(0, f);
    liqbechh.closed = true;
    liqbechh.strokeColor = bechhcol;
    liqbechh.fillColor = bechhcol;
    gradh.bringToFront();
    becherh.bringToFront()
}

function fill_bechb() {
    f = bechbvol / nbgradb * bech_h;
    liqbechb = new Path(new Point(bech_center - bech_w / 2, bech_h * 3 - amp_top));
    liqbechb.lineBy(0, -f);
    liqbechb.lineBy(bech_w, 0);
    liqbechb.lineBy(0, f);
    liqbechb.closed = true;
    liqbechb.strokeColor = bechbcol;
    liqbechb.fillColor = bechbcol;
    gradb.bringToFront();
    becherb.bringToFront();
}


function redraw_amp() {
    ampoule.remove();
    solb.remove();
    solbamp.remove();
    solh.remove();
    solhamp.remove();
    solbpoints.remove();
    solhpoints.remove();
    draw_ampoule();
    draw_solb();
    ponctuate_solb();
    draw_solh();
    ponctuate_solh();
}


function solivol_change() {
    var old = solivol;
    if (solivol_input.reportValidity() === false || solivol_input.value === "") { return }
    else { solivol = Number(solivol_input.value) }
    if (solivol + solevol > 20) {
        solivol = old;
        solivol_input.value = old
    }
    else {
        verify_den();
        if (deni > dene) {
            solb.remove();
            solbamp.remove();
            solbpoints.remove();
            draw_solb();
            ponctuate_solb()
        }
        solh.remove();
        solhamp.remove();
        solhpoints.remove();
        draw_solh();
        ponctuate_solh();
        qini = solivol * soliconc;
        q_input.value = qini;
        draw_text()
    }
}


function solevol_change() {
    var old = solevol;
    if (solevol_input.reportValidity() === false || solevol_input.value === "") { return }
    else { solevol = Number(solevol_input.value) }
    if (solivol + solevol > 20) {
        solevol = old;
        solevol_input.value = old
    }
    else {
        verify_den();
        if (dene > deni) {
            solb.remove();
            solbamp.remove();
            solbpoints.remove();
            draw_solb();
            ponctuate_solb()
        }
        solh.remove();
        solhamp.remove();
        solhpoints.remove();
        draw_solh();
        ponctuate_solh();
        draw_text()
    }
}

function soliconc_change() {
    if (soliconc_input.reportValidity() === false || soliconc_input.value === "") { return }
    else { soliconc = Number(soliconc_input.value) }
    verify_den();
    qini = solivol * soliconc;
    q_input.value = qini;
    redraw_amp();
    draw_text()
}
function lambda_change() {
    if (lambda_input.reportValidity() === false || lambda_input.value === "") { return }
    else { lambda = Number(lambda_input.value) }
}

function onFrame(event) {
    if (rotate_ampoule && n < 5) {
        var ampgroup = new Group([solbamp, solhamp, solbpoints, solhpoints, ampoule]);
        extract_but.disabled = true;
        solivol_input.disabled = true;
        solevol_input.disabled = true;
        soliconc_input.disabled = true;
        lambda_input.disabled = true;
        dene_input.disabled = true;
        deni_input.disabled = true;
        if (Math.round(Math.abs(ampoule.rotation)) < 20) {
            ampgroup.rotate(sens * 5);
        } else {
            sens = sens * -1;
            ampgroup.rotate(sens * 5);
        }
        if (Math.abs(ampoule.rotation) < 0.1) {
            n = n + 1
        }
    }
    if (rotate_ampoule && n >= 5) {
        rotate_ampoule = false;
        qtot = soliconc * solivol + soleconc * solevol;
        soliconc = qtot / (solivol + lambda * solevol);
        soleconc = lambda * soliconc;
        verify_den();
        redraw_amp();
        draw_text();
        trans_but.disabled = false;
        ajout = solevol;
        ajout_input.value = ajout
    }
}

function extract() {
    rotate_ampoule = true;
    sens = 1;
    n = 1;
    if (first_extraction) {
        solivol_input.value = solivol;
        solevol_input.value = solevol;
        soliconc_input.value = soliconc;
        deni_input.value = deni.toFixed(1);
        dene_input.value = dene.toFixed(1);
        lambda_input.value = lambda;
        first_extraction = false
    }
}

function trans() {
    trans_but.disabled = true;
    bechbconc = (bechbconc * bechbvol + solbconc * solbvol) / (bechbvol + solbvol);
    bechbvol = bechbvol + solbvol;
    bechbcol = solbcol;
    solbvol = 0;
    becherb.remove(); gradb.remove();
    draw_bechb();
    redraw_amp();
    draw_text();
    if (liqbechb != undefined) {
        liqbechb.remove();
        bechbpoints.remove()
    }
    fill_bechb();
    ponctuate_bechb();
    setTimeout(function () {
        bechhconc = (bechhconc * bechhvol + solhconc * solhvol) / (bechhvol + solhvol);
        bechhvol = bechhvol + solhvol;
        bechhcol = solhcol;
        solhvol = 0;
        becherh.remove(); gradh.remove();
        draw_bechh();
        redraw_amp();
        draw_text()
        if (liqbechh != undefined) {
            liqbechh.remove();
            bechhpoints.remove()
        }
        fill_bechh();
        ponctuate_bechh();
        recup_but.disabled = false;
    }, 1000)
}

function recup() {
    if (deni >= dene) {
        solbvol = bechbvol;
        solbconc = bechbconc;
        solbcol = bechbcol;
        solivol = solbvol;
        soliconc = solbconc;
        solevol = 0;
        soleconc = 0;
        solhvol = 0;
        solhconc = 0;
        solhcol = bechhcol;
        bechbvol = 0;
        liqbechb.remove();
        bechbpoints.remove();
        fill_bechb();
        redraw_amp();
        draw_text()
    }
    if (deni < dene) {
        solhvol = bechhvol;
        solhconc = bechhconc;
        solhcol = bechhcol;
        solivol = solhvol;
        soliconc = solhconc;
        solevol = 0;
        soleconc = 0;
        solbvol = 0;
        solbconc = 0;
        solbcol = bechbcol;
        bechhvol = 0;
        liqbechh.remove();
        bechhpoints.remove();
        fill_bechh();
        redraw_amp();
        draw_text()
    }
    recup_but.disabled = true;
    ajout_but.disabled = false;
    ajout_input.disabled = false;
}

function deni_change() {
    var old = deni;
    if (deni_input.reportValidity() === false || deni_input.value === "") { return }
    else { deni = Number(deni_input.value) }
    if (deni === dene && old < dene) {
        deni = deni + 0.1;
        deni_input.value = deni.toFixed(1)
    } else if (deni === dene && old > dene) {
        deni = deni - 0.1;
        if (deni === 0) { deni = old }
        deni_input.value = deni.toFixed(1)
    }
    verify_den();
    if ((old > dene && deni < dene) || (old < dene && deni > dene)) {
        redraw_amp();
        draw_text()
    }
}

function dene_change() {
    var old = dene;
    if (dene_input.reportValidity() === false || dene_input.value === "") { return }
    else { dene = Number(dene_input.value) }
    if (deni === dene && old < deni) {
        dene = dene + 0.1;
        dene_input.value = dene.toFixed(1)
    } else if (deni === dene && old > deni) {
        dene = dene - 0.1;
        if (dene === 0) { dene = old }
        dene_input.value = dene.toFixed(1)
    }
    verify_den();
    if ((old > deni && dene < deni) || (old < deni && dene > deni)) {
        redraw_amp();
        draw_text()
    }
}

function verify_den() {
    if (deni >= dene) {
        solbvol = solivol;
        solhvol = solevol;
        solbconc = soliconc;
        solhconc = soleconc;
        solhcol = "rgb(255, 204, 255)";
        solbcol = "rgb(204, 255, 179)";
        solbid = "i";
        solhid = "e"
    }
    else {
        solbvol = solevol;
        solhvol = solivol;
        solhconc = soliconc;
        solbconc = soleconc;
        solbcol = "rgb(255, 204, 255)";
        solhcol = "rgb(204, 255, 179)";
        solhid = "i";
        solbid = "e"
    }
}

function ajout() {
    solevol = ajout;
    ajout_input.value = ajout;
    verify_den();
    if (dene > deni) {
        solb.remove();
        solbamp.remove();
        solbpoints.remove();
        draw_solb();
        ponctuate_solb()
    }
    solh.remove();
    solhamp.remove();
    solhpoints.remove();
    draw_solh();
    ponctuate_solh();
    draw_text();
    extract_but.disabled = false;
    ajout_but.disabled = true;
    ajout_input.disabled = true;
}

function ajout_change() {
    var old = ajout;
    if (ajout_input.reportValidity() === false || ajout_input.value === "") { return }
    else { ajout = Number(ajout_input.value) }
    if (solivol + ajout > 20) {
        ajout = old;
        ajout_input.value = old;
    }
}

function init() {
    location.reload()
}

function draw_text() {
    if (show.checked) {
        textgroup.remove();
        textgroup = new Group();
        var h = view.size.height;
        var w = view.size.width;
        if (solhvol != 0) {
            var solhtext = new PointText(new Point(w * 0.05, h * 0.3));
            solhtext.fontSize = w * 0.02;
            solhtext.shadowColor = solhcol;
            solhtext.shadowBlur = 5;
            solhtext.shadowOffset = new Point(5, 5);

            if (solhid === "i") { a = "Solvant initial" }
            else { a = "Solvant d'extraction" }
            solhtext.content = a + "\nVol. = " + solhvol + " mL" + "\nConc. = " + solhconc.toFixed(2) + " mg/L";
            textgroup.addChild(solhtext);
        }
        if (solbvol != 0) {
            var solbtext = new PointText(new Point(w * 0.05, h * 0.7));
            solbtext.fontSize = w * 0.02;
            solbtext.shadowColor = solbcol;
            solbtext.shadowBlur = 5;
            solbtext.shadowOffset = new Point(5, 5);
            if (solbid === "i") { a = "Solvant initial" }
            else { a = "Solvant d'extraction" }
            solbtext.content = a + "\nVol. = " + solbvol + " mL" + "\nConc. = " + solbconc.toFixed(2) + " mg/L";
            textgroup.addChild(solbtext)
        }

        if (bechbvol != 0) {
            var bechbtext = new PointText(new Point(w * 0.7, h * 0.8));
            bechbtext.fontSize = w * 0.02;
            bechbtext.shadowColor = bechbcol;
            bechbtext.shadowBlur = 5;
            bechbtext.shadowOffset = new Point(5, 5);
            if (solbid === "i") { a = "Solvant initial", b = "restante" }
            else { a = "Solvant d'extraction", b = "extraite" }
            q = bechbvol * bechbconc;
            bechbtext.content = a + "\nVol. = " + bechbvol + " mL" + "\nConc. = " + bechbconc.toFixed(2) + " mg/L" + "\nQuantité " + b + " = " + q.toFixed(2) + " µg";
            textgroup.addChild(bechbtext)
        }

        if (bechhvol != 0) {
            var bechhtext = new PointText(new Point(w * 0.7, h * 0.2));
            bechhtext.fontSize = w * 0.02;
            bechhtext.shadowColor = bechhcol;
            bechhtext.shadowBlur = 5;
            bechhtext.shadowOffset = new Point(5, 5)
            if (solhid === "i") { a = "Solvant initial", b = "restante" }
            else { a = "Solvant d'extraction", b = "extraite" }
            q = bechhvol * bechhconc;
            bechhtext.content = a + "\nVol. = " + bechhvol + " mL" + "\nConc. = " + bechhconc.toFixed(2) + " mg/L" + "\nQuantité " + b + " = " + q.toFixed(2) + " µg";
            textgroup.addChild(bechhtext)
        }

        if (bechhvol != 0 || bechbvol != 0) {
            var rdt = new PointText(new Point(w * 0.6, h * 0.5));
            rdt.fontSize = w * 0.02;
            rdt.shadowColor = "gold";
            rdt.shadowBlur = 5;
            rdt.shadowOffset = new Point(5, 5);
            if (solhid === "e") { var r = bechhvol * bechhconc / qini * 100 }
            else { var r = bechbvol * bechbconc / qini * 100 }
            rdt.content = "Rendement = " + r.toFixed(1) + " %";
            textgroup.addChild(rdt)
        }
    }
    else {
        textgroup.remove();
        textgroup = new Group();
        var h = view.size.height;
        var w = view.size.width;
        if (solhvol != 0) {
            var solhtext = new PointText(new Point(w * 0.05, h * 0.3));
            solhtext.fontSize = w * 0.02;
            solhtext.shadowColor = solhcol;
            solhtext.shadowBlur = 5;
            solhtext.shadowOffset = new Point(5, 5);

            if (solhid === "i") { a = "Solvant initial" }
            else { a = "Solvant d'extraction" }
            solhtext.content = a + "\nVol. = ? mL" + "\nConc. = ? mg/L";
            textgroup.addChild(solhtext);
        }
        if (solbvol != 0) {
            var solbtext = new PointText(new Point(w * 0.05, h * 0.7));
            solbtext.fontSize = w * 0.02;
            solbtext.shadowColor = solbcol;
            solbtext.shadowBlur = 5;
            solbtext.shadowOffset = new Point(5, 5);
            if (solbid === "i") { a = "Solvant initial" }
            else { a = "Solvant d'extraction" }
            solbtext.content = a + "\nVol. = ? mL" + "\nConc. = ? mg/L";
            textgroup.addChild(solbtext)
        }

        if (bechbvol != 0) {
            var bechbtext = new PointText(new Point(w * 0.7, h * 0.8));
            bechbtext.fontSize = w * 0.02;
            bechbtext.shadowColor = bechbcol;
            bechbtext.shadowBlur = 5;
            bechbtext.shadowOffset = new Point(5, 5);
            if (solbid === "i") { a = "Solvant initial", b = "restante" }
            else { a = "Solvant d'extraction", b = "extraite" }
            q = bechbvol * bechbconc;
            bechbtext.content = a + "\nVol. = ? mL" + "\nConc. = ? mg/L" + "\nQuantité " + b + " = ? µg";
            textgroup.addChild(bechbtext)
        }

        if (bechhvol != 0) {
            var bechhtext = new PointText(new Point(w * 0.7, h * 0.2));
            bechhtext.fontSize = w * 0.02;
            bechhtext.shadowColor = bechhcol;
            bechhtext.shadowBlur = 5;
            bechhtext.shadowOffset = new Point(5, 5)
            if (solhid === "i") { a = "Solvant initial", b = "restante" }
            else { a = "Solvant d'extraction", b = "extraite" }
            q = bechhvol * bechhconc;
            bechhtext.content = a + "\nVol. = ? mL" + "\nConc. = ? mg/L" + "\nQuantité " + b + " = ? µg";
            textgroup.addChild(bechhtext)
        }
        if (bechhvol != 0 || bechbvol != 0) {
            var rdt = new PointText(new Point(w * 0.6, h * 0.5));
            rdt.fontSize = w * 0.02;
            rdt.shadowColor = "gold";
            rdt.shadowBlur = 5;
            rdt.shadowOffset = new Point(5, 5);
            if (solhid === "e") { var r = bechhvol * bechhconc / qini * 100 }
            else { var r = bechbvol * bechbconc / qini * 100 }
            rdt.content = "Rendement = ? %";
            textgroup.addChild(rdt)
        }
    }
}

function show_change() {
    draw_text()
}
