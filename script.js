const matrikelnummerInput = document.getElementById("matrikelnummer");
const calculateBtn = document.getElementById("calculateBtn");
const tasksContainer = document.getElementById("tasksContainer");

calculateBtn.addEventListener("click", () => {
    const input = matrikelnummerInput.value.trim();

    if (!/^\d{8}$/.test(input)) {
        alert("Bitte eine gültige 8-stellige Matrikelnummer eingeben.");
        return;
    }

    const matrikelnummer = parseMatrikelnummer(input);

    generateTasks(matrikelnummer);
});

function parseMatrikelnummer(value) {
    const digits = value.trim().split("");

    return {
        a: Number(digits[0]),
        b: Number(digits[1]),
        c: Number(digits[2]),
        d: Number(digits[3]),
        e: Number(digits[4]),
        f: Number(digits[5]),
        g: Number(digits[6]),
        h: Number(digits[7]),
    };
}

function generateTasks(matrikelnummer) {

    tasksContainer.innerHTML = ""
    calculateTask1(matrikelnummer)
    calculateTask2(matrikelnummer)
    calculateTask3(matrikelnummer)
    calculateTask4(matrikelnummer)
    calculateTask5(matrikelnummer)
    calculateTask7(matrikelnummer)
    calculateTask8(matrikelnummer)

}

function calculateTask1(matrikelnummer) {

    tasksContainer.innerHTML += `
        <div class="task-card">
            <h3>Aufgabe 1</h3>
            <div class="table-wrapper">
                <table class="result-table" id="task-1-table">
                    <thead>
                        <tr>
                            <th>Schicht</th>
                            <th>Schichtdicke [cm]</th>
                            <th>Wichte [kN/m³]</th>
                            <th>Last [kN/m²]</th>
                        </tr>
                    </thead>
                    <!--not nice but works...-->
                    <tbody>
                        <tr>
                            <td>Pfastersteine Beton unbewehrt</td>
                            <td>5</td>
                            <td>25</td>
                            <td>${(0.05 * 25).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td>Splittbett</td>
                            <td>${(3+0.25*matrikelnummer.f).toFixed(2)}</td>
                            <td>19</td>
                            <td>${((3+0.25*matrikelnummer.f)/100*19).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td>XPS Wärmedämmung</td>
                            <td>${(16+0.5*matrikelnummer.h).toFixed(2)}</td>
                            <td>0.45</td>
                            <td>${((16+0.5*matrikelnummer.h)/100*0.45).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td>Bituminöse Abdichtung (2 lg.)</td>
                            <td>1</td>
                            <td>11</td>
                            <td>${(1/100*11).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td>Polysterol Wärmedämmung</td>
                            <td>${(6+0.5*matrikelnummer.g).toFixed(2)}</td>
                            <td>0.45</td>
                            <td>${((6+0.5*matrikelnummer.g)/100*0.45).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td>Bituminöse Dampfsperre</td>
                            <td>0.5</td>
                            <td>11</td>
                            <td>${(0.5/100*11).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td>Betondecke</td>
                            <td>${(30-0.5*matrikelnummer.h).toFixed(2)}</td>
                            <td>25</td>
                            <td>${((30-0.5*matrikelnummer.h)/100*25).toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td>Gipsputz</td>
                            <td>${(0.5+0.2*matrikelnummer.g).toFixed(2)}</td>
                            <td>12</td>
                            <td>${((0.5+0.2*matrikelnummer.g)/100*12).toFixed(2)}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>`

    const table = document.getElementById("task-1-table");
    const rows = table.querySelectorAll("tbody tr");

    let summe = 0;

    rows.forEach(row => {
        const wert = parseFloat(row.cells[3].textContent);

        if (!isNaN(wert)) {
            summe += wert;
        }
    });

    const sumRow = document.createElement("tr");

    sumRow.innerHTML = `
    <td colspan="3"><strong>Summe</strong></td>
    <td><strong>${summe.toFixed(2)}</strong></td>
`;

    table.querySelector("tbody").appendChild(sumRow);

}

function calculateTask2(matrikelnummer) {
    x = 2 + 0.5 * matrikelnummer.f
    y = 2 + 0.5 * matrikelnummer.g
    z = 2 + 0.5 * matrikelnummer.h

    gleichlastSTA = 0.00285 * 78.5

    flaechenlastSTB = 0.14 * 25
    gleichlastSTB = flaechenlastSTB * z

    belastung = gleichlastSTA + gleichlastSTB

    tasksContainer.innerHTML +=
    `<div class="task-card">
        <h3>Aufgabe 2</h3>
        <div class="values-grid">
    
            <div class="value-item">
                <span class="label">x</span>
                <span class="value">${x.toFixed(2)} m</span>
            </div>
    
            <div class="value-item">
                <span class="label">y</span>
                <span class="value">${y.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">z</span>
                <span class="value">${z.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">Gleichlast Stahl</span>
                <span class="value">${gleichlastSTA.toFixed(2)} kN/m</span>
            </div>
            <div class="value-item">
                <span class="label">Flächenlast Stahlbeton</span>
                <span class="value">${flaechenlastSTB.toFixed(2)} kN/m²</span>
            </div>
            <div class="value-item highlight">
                <span class="label">Belastung</span>
                <span class="value">${belastung.toFixed(2)} kN/m</span>
            </div>
        </div>
    </div>`


}

function calculateTask3(matrikelnummer) {
    x = 0.5 + 0.1 * matrikelnummer.f
    y = 1 + 0.5 * matrikelnummer.g
    z = 2 + 0.7 * matrikelnummer.h
    w = 3 * x

    gleichlastTraeger = 0.2 * 0.4 * 5
    gleichlastBelag = 0.05 * x * 5

    belastung = gleichlastTraeger + gleichlastBelag

    tasksContainer.innerHTML += `
    <div class="task-card">
        <h3>Aufgabe 3</h3>
        <div class="values-grid">
            <div class="value-item">
                <span class="label">x</span>
                <span class="value">${x.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">y</span>
                <span class="value">${y.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">z</span>
                <span class="value">${z.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">w</span>
                <span class="value">${w.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">Gleichlast Träger</span>
                <span class="value">${gleichlastTraeger.toFixed(3)} kN/m</span>
            </div>
            <div class="value-item">
                <span class="label">Gleichlast Belag</span>
                <span class="value">${gleichlastBelag.toFixed(3)} kN/m</span>
            </div>
            <div class="value-item highlight">
                <span class="label">Belastung</span>
                <span class="value">${belastung.toFixed(3)} kN/m</span>
            </div>
        </div>
    </div>`



}

function calculateTask4(matrikelnummer) {
    f1 = 3 + 3 * matrikelnummer.f
    f2 = 3 * matrikelnummer.h
    q = 1 + 1 * matrikelnummer.g
    x = 2 + 2 * matrikelnummer.f
    y = 2 + 2 * matrikelnummer.g
    z = 2 + 2 * matrikelnummer.h
    w = x + y + z

    ah = f2
    av = ((f1 * (y+z)) + (4 * z * z/2)) / w
    bv = f1 + q * z - av

    tasksContainer.innerHTML += `
    <div class="task-card">
        <h3>Aufgabe 4</h3>
        <h4>Eingangswerte</h4>
        <div class="values-grid">
            <div class="value-item">
                <span class="label">F₁</span>
                <span class="value">${f1.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">F₂</span>
                <span class="value">${f2.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">q</span>
                <span class="value">${q.toFixed(2)} kN/m</span>
            </div>
            <div class="value-item">
                <span class="label">x</span>
                <span class="value">${x.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">y</span>
                <span class="value">${y.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">z</span>
                <span class="value">${z.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">w</span>
                <span class="value">${w.toFixed(2)} m</span>
            </div>
        </div>
        <h4 style="margin-top:1.5rem;">Auflagerkräfte</h4>
        <div class="values-grid">
            <div class="value-item highlight">
                <span class="label">Aₕ</span>
                <span class="value">${ah.toFixed(2)} kN</span>
            </div>
            <div class="value-item highlight">
                <span class="label">Aᵥ</span>
                <span class="value">${av.toFixed(2)} kN</span>
            </div>
            <div class="value-item highlight">
                <span class="label">Bᵥ</span>
                <span class="value">${bv.toFixed(2)} kN</span>
            </div>
        </div>
    </div>`
}

function calculateTask5(matrikelnummer) {
    const f1 = 2 + 3 * matrikelnummer.f;
    const f2 = 1 + 1 * matrikelnummer.f;
    const f3 = 3 * matrikelnummer.h;
    const q = 1 + 1 * matrikelnummer.g;

    const x = 1 + 1 * matrikelnummer.f;
    const y = 1 + 1 * matrikelnummer.g;
    const z = 1 + 1 * matrikelnummer.h;

    const w = x + y + z;

    ah = -f3
    av = q * x + f1 + f2
    am = q * x * x / 2 + f1 * (x + y) + f2 * w


    tasksContainer.innerHTML += `
    <div class="task-card">
        <h3>Aufgabe 5</h3>
        <h4>Eingangswerte</h4>
        <div class="values-grid">
            <div class="value-item">
                <span class="label">F₁</span>
                <span class="value">${f1.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">F₂</span>
                <span class="value">${f2.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">F₃</span>
                <span class="value">${f3.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">q</span>
                <span class="value">${q.toFixed(2)} kN/m</span>
            </div>
            <div class="value-item">
                <span class="label">x</span>
                <span class="value">${x.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">y</span>
                <span class="value">${y.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">z</span>
                <span class="value">${z.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">w</span>
                <span class="value">${w.toFixed(2)} m</span>
            </div>
        </div>
        <h4 style="margin-top:1.5rem;">Auflagerkräfte</h4>
        <div class="values-grid">
            <div class="value-item highlight">
                <span class="label">Aₕ</span>
                <span class="value">${ah.toFixed(2)} kN</span>
            </div>
            <div class="value-item highlight">
                <span class="label">Aᵥ</span>
                <span class="value">${av.toFixed(2)} kN</span>
            </div>
            <div class="value-item highlight">
                <span class="label">Aₘ</span>
                <span class="value">${am.toFixed(2)} kNm</span>
            </div>
        </div>
    </div>
    `

}

function calculateTask7(matrikelnummer) {
    const f1 = 10 + 3 * matrikelnummer.h;
    const f2 = 10 + 3 * matrikelnummer.f;
    const q1 = 2 + matrikelnummer.f;
    const q2 = 2 + matrikelnummer.g;

    const x = 1 + 0.5 * (matrikelnummer.f + matrikelnummer.g + matrikelnummer.h);
    const y = x + 0.2 * (matrikelnummer.g + matrikelnummer.h);
    const z = x + 0.2 * (matrikelnummer.g + matrikelnummer.f);
    const w = x + x + x + y + z;

    av = ((q1 * x * (x / 2 + y + x + z)) + (f1 * (x + z)) + (f2 * z) - (q2 * x * x / 2)) / (y + x + z)
    bv = (q1 * x) + f1 + f2 + (q2 * x) - av

    systemLengths = [x, y, x, z, x]

    svgXScale = 1000 / w
    xA = x * svgXScale
    xC = (x + y) * svgXScale
    xD = (x + y + x) * svgXScale
    xB = (x + y + x + z) * svgXScale

    vBr = q2 * x
    vBl = vBr - bv
    vDr = vBl
    vDl = vDr + f2
    vCr = vDl
    vCl = vCr + f1
    vAr = vCl
    vAl = vAr - av
    shearForce = [0, vAl, vAr, vCl, vCr, vDl, vDr, vBl, vBr, 0]

    mA = - q1 * x * (x/2)
    mC = - q1 * x * (x/2 + y) + av * y
    mD = - q2 * x * (x/2 + z) + bv * z
    mB = - q2 * x * (x/2)
    qq1 = (q1 * x * x) / 8
    qq2 = (q2 * x * x) / 8
    moments = [0, mA, mA, mC, mC, mD, mD, mB, mB, 0]
    maxMoment = Math.abs(Math.max(mA, mC, mD, mB))
    minMoment = Math.abs(Math.min(mA, mC, mD, mB))
    svgYMomentScale = 200 / Math.max(maxMoment, minMoment)
    mA = mA * svgYMomentScale
    mC = mC * svgYMomentScale
    mD = mD * svgYMomentScale
    mB = mB * svgYMomentScale
    //qq1 = qq1 * svgYMomentScale
    //qq2 = qq2 * svgYMomentScale

    parabolas = [qq1, 0, 0, 0, qq2]
    console.log(parabolas)



    tasksContainer.innerHTML += `
    <div class = "task-card">
        <h3> Aufgabe 7 </h3>
        <h4>Eingangswerte</h4>
        <div class="values-grid">
            <div class="value-item">
                <span class="label">F₁</span>
                <span class="value">${f1.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">F₂</span>
                <span class="value">${f2.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">q₁</span>
                <span class="value">${q1.toFixed(2)} kN/m</span>
            </div>
            <div class="value-item">
                <span class="label">q₂</span>
                <span class="value">${q2.toFixed(2)} kN/m</span>
            </div>
            <div class="value-item">
                <span class="label">x</span>
                <span class="value">${x.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">y</span>
                <span class="value">${y.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">z</span>
                <span class="value">${z.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">w</span>
                <span class="value">${w.toFixed(2)} m</span>
            </div>
        </div>
        <h4 style="margin-top:1.5rem;">Lagerreaktionen</h4>
        <div class="values-grid">
            <div class="value-item highlight">
                <span class="label">Aᵥ</span>
                <span class="value">${av.toFixed(2)} kN</span>
            </div>
            <div class="value-item highlight">
                <span class="label">Bᵥ</span>
                <span class="value">${bv.toFixed(2)} kN</span>
            </div>
        </div>
        <h4>Querkräfte</h4>
        ${drawForceDiagram(systemLengths, shearForce, [], "shear-force")}
        
        <h4>Momente</h4>
        ${drawForceDiagram(systemLengths, moments, parabolas, "bending-moment")}
    </div>
    `
}

function calculateTask8(matrikelnummer) {
    const F1 = 10 + 2 * matrikelnummer.g
    const F2 = 10 + 2 * matrikelnummer.h
    const q = 1 + 0.5 * matrikelnummer.f
    const x = 1 + 0.2 * (matrikelnummer.f + matrikelnummer.g + matrikelnummer.h)
    const y = x + 0.2 * (matrikelnummer.g + matrikelnummer.h)
    const z = x + 0.2 * (matrikelnummer.g + matrikelnummer.f)
    const w = x + x + y + z

    bv = (F1*x + F2*(x+y) + q*x*(x+y+z+x/2))/(x+y+z)
    av = F1 + F2 + q*x - bv

    systemLengths = [x, y, z, x]

    vBr = q*x
    vBl = vBr - bv
    vDr = vBl
    vDl = vDr + F2
    vCr = vDl
    vCl = vCr + F1
    vAr = vCl - av
    shearForce = [vAr, vCl, vCr, vDl, vDr, vBl, vBr, 0]

    mC = av * x
    mD = av * (x+y)
    mD = av * (x+y) - F1 * (y)
    mB = - q * x * (x/2)
    moments = [0, mC, mC, mD, mD, mB, mB, 0]
    qq = (q * x * x)/8
    parabolas = [0,0,0,qq]



    tasksContainer.innerHTML += `
    <div class = "task-card">
        <h3> Aufgabe 8 </h3>
        <h4>Eingangswerte</h4>
        <div class="values-grid">
            <div class="value-item">
                <span class="label">F₁</span>
                <span class="value">${F1.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">F₂</span>
                <span class="value">${F2.toFixed(2)} kN</span>
            </div>
            <div class="value-item">
                <span class="label">q</span>
                <span class="value">${q.toFixed(2)} kN/m</span>
            </div>
            <div class="value-item">
                <span class="label">x</span>
                <span class="value">${x.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">y</span>
                <span class="value">${y.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">z</span>
                <span class="value">${z.toFixed(2)} m</span>
            </div>
            <div class="value-item">
                <span class="label">w</span>
                <span class="value">${w.toFixed(2)} m</span>
            </div>
        </div>
        <h4 style="margin-top:1.5rem;">Lagerreaktionen</h4>
        <div class="values-grid">
            <div class="value-item highlight">
                <span class="label">Aᵥ</span>
                <span class="value">${av.toFixed(2)} kN</span>
            </div>
            <div class="value-item highlight">
                <span class="label">Bᵥ</span>
                <span class="value">${bv.toFixed(2)} kN</span>
            </div>
        </div>
        <h4>Querkräfte</h4>
        ${drawForceDiagram(systemLengths, shearForce, [], "shear-force")}
        
        <h4>Momente</h4>
        ${drawForceDiagram(systemLengths, moments, parabolas, "bending-moment")}
    </div>
    `
}

function drawForceDiagram(lengts, forces, parabolas, lineClass) {
    wholeLength = lengts.reduce((a,b) => a+b)
    scaleX = 1000/wholeLength

    min = Math.abs(Math.min(...forces))
    max = Math.abs(Math.max(...forces))
    scaleY = 200/Math.max(min, max)

    path = "M0 0 "
    texts = ""

    currentLength = 0
    lengthCounter = 0
    isRightValue = true
    for (i = 0; i < forces.length; i++) {
        if (!isRightValue && (parabolas.length >= lengthCounter) && (parabolas[lengthCounter-1] !== 0)) {
            line = `Q ${(currentLength-lengts[lengthCounter-1]/2)*scaleX} ${((forces[i-1]+forces[i])/2 + parabolas[lengthCounter-1]*2)*scaleY} ${currentLength*scaleX} ${forces[i]*scaleY} `
        } else {
            line = `L ${currentLength*scaleX} ${forces[i]*scaleY} `
        }
        path += line

        if (forces[i] < 0) {
            textY = forces[i]*scaleY - 20
        } else {
            textY = forces[i]*scaleY + 20
        }
        texts += `<text x="${currentLength*scaleX-20}" y="${textY}">${forces[i].toFixed(2)}</text>`

        if (isRightValue) {
            currentLength += lengts[lengthCounter]
            lengthCounter++
            isRightValue = false
        } else {
            isRightValue = true
        }
    }

    return `<svg viewBox="-50 -250 1100 500">
        <line x1="0" y1="0" x2="1000" y2="0" class="beam"></line>
        <path d="${path}" class="${lineClass}"></path>
        ${texts}
    </svg>`

}













