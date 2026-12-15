export const survivalRisk = `grid = np.unique(np.r_[0,time])
def km(indices):
    t,e = time[indices],status[indices]
    return np.cumprod([1-((t==d)&e).sum()/max(1,(t>=d).sum()) for d in grid])

def logrank(indices,left):
    score = variance = 0.
    t,e = time[indices],status[indices]
    for d in np.unique(t[e]):
        risk = t>=d
        hits = (t==d)&e
        n,m = risk.sum(),hits.sum()
        p = left[risk].mean()
        score += left[hits].sum()-m*p
        variance += m*p*(1-p)*(n-m)/max(n-1,1)
    return score**2/max(variance,1e-9)`;

export const survivalTree = `def grow(indices,query,depth=0):
    best,split = 0,None
    if depth<3 and status[indices].any():
        for j in rng.choice(2,1):
            for cut in np.unique(x[indices,j]):
                left = x[indices,j]<=cut
                if min(left.sum(),(~left).sum())<3:
                    continue
                gain = logrank(indices,left)
                if gain>best:
                    best,split = gain,indices[left if query[j]<=cut else ~left]
    return km(indices) if split is None else grow(split,query,depth+1)`;
