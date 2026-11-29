import hashlib, re
META = {"index.html":{"p":"i","n":4,"old":"49962bc1bca4eb8a76ba71ec00b36d3666b5ba8e3557c751cf7d4b78095b9fbe","new":"4120f75ad102435dcd71d6db08372c1c3aa063d41c1ff10d2222235135dd9381","len":[4972,4809,4980,1936]},"admin.html":{"p":"a","n":4,"old":"04fa4e44cc80dab8d828a2ef825b0aa42baf025302db795455b9634d118cb979","new":"00983a2988764291a7cab9b3e95d318b7d9340e339646c68a9f82bf41a66f1ba","len":[4920,4983,4999,3803]}}
for name, m in META.items():
    body = ""
    for n, size in enumerate(m["len"]):
        c = open("deploy/%s%02d.txt" % (m["p"], n), encoding="utf-8", newline="").read()[:size]
        if len(c) == size - 1:
            c += "\n"
        body += c
    src = open(name, "rb").read()
    assert hashlib.sha256(src).hexdigest() == m["old"], name + ": base changed"
    text = src.decode("utf-8")
    p = re.split("§([0-9]+),([0-9]+)§", body)
    assert p[0] == "", name + ": bad patch"
    for i in range(len(p) - 3, 0, -3):
        text = text[:int(p[i])] + p[i + 2] + text[int(p[i + 1]):]
    out = text.encode("utf-8")
    assert hashlib.sha256(out).hexdigest() == m["new"], name + ": result differs, nothing written"
    open(name, "wb").write(out)
    print(name, "ok")
