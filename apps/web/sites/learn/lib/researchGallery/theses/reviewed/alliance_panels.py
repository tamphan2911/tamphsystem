"""Build two non-survey panels. Pass a VCI annual balance-sheet export as argument.
Only ratios, log assets and the event register are exported, never original statements.
"""
import io
import json
from pathlib import Path
import sys
import zipfile

import numpy as np
import pandas as pd
import requests

HERE = Path(__file__).parent
EVENTS = [["SHB",2019,"MoMo","launch","https://www.shb.com.vn/shb-trien-khai-dich-vu-lien-ket-vi-dien-tu-momo/"],
    ["NAB",2019,"MoMo","launch","https://www.namabank.com.vn/dich-vu-lien-ket-the-ghi-no-noi-dia-tai-khoan-nam-a-bank-va-vi-dien-tu-momo"],
    ["BID",2020,"ZaloPay","launch","https://bidv.com.vn/bidv/ca-nhan/thong-bao/dich-vu-the/lien-ket-the-bidv-tren-vi-dien-tu-zalopay-cung-dich-vu-tokenization"],
    ["VPB",2021,"Cake","launch","https://www.vpbank.com.vn/tin-tuc/thong-cao-bao-chi/2021/ra-mat-ngan-hang-so-cake"],
    ["STB",2022,"ZaloPay","available","https://www.sacombank.com.vn/trang-chu/tin-tuc/tin-sacombank/news-2022/mo-tai-khoan-sacombank-de-dang-ngay-tren-vi-zalopay.html"],
    ["VPB",2015,"MoMo","available","https://www.vpbank.com.vn/tin-tuc/tin-vpbank/2015/vpbank-hop-tac-voi-vi-dien-tu-momo"],
    ["VCB",2019,"MoMo","available","https://www.vietcombank.com.vn/vi-VN/KHCN/Truy-cap-nhanh/Tin-noi-bat/Articles/cung-vietcombank-ket-noi-vi-momo-de-nhan-co-hoi-du-lich-chau-au"],
    ["TPB",2017,"MoMo","available","https://tpb.vn/wps/wcm/connect/2dc5296e-2136-4a42-8cfb-dd7f245fd676/lien_ket_tpbank_voi_momo_nhan_ngay_100k.pdf?CVID=m0kfhHO&MOD=AJPERES#page=1"],
    ["OCB",2021,"Appota","signed","https://ocb.com.vn/vi/tin-tuc-su-kien/tin-tuc/ocb-ky-hop-tac-ket-noi-voi-vi-appota"]]
CODES = "AL AK - AZ AR CA - CO CT DE DC FL GA - HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA - RI SC SD TN TX UT VT VA - WA WV WI WY".split()


def export(key, data):
    values = data.round(7).astype(object).fillna("NA").values.tolist()
    print(key, data.shape, data.iloc[:,0].nunique())
    (HERE/f"{key}.json").write_text(json.dumps([list(data.columns), *values], allow_nan=False, separators=(",",":")))


def alliances(file):
    x=pd.read_excel(file,usecols=[1,2,11,18,48,49,50,62]).dropna()
    x.columns=["bank","year","assets","funds","net","gross","reserve","dep"]
    x=x[x.year.between(2013,2024) & ~x.bank.isin(["TIN","EVF"])].copy()
    assert not x.duplicated(["bank","year"]).any()
    assert (x.gross+x.reserve-x.net).abs().le(5).all()
    assert (x.assets-x.funds).abs().le(x.assets*.0001).all()
    assert (x[["assets","gross","dep"]]>0).all().all()
    x["scale"]=np.log(x.assets/1e9)
    x["loanRatio"]=100*x.gross/x.assets
    x["depositRatio"]=100*x.dep/x.assets
    x["reserveRatio"]=-100*x.reserve/x.gross
    e=pd.DataFrame(EVENTS,columns=["bank","year","platform","evidence","notice"])
    d=x[["bank","year","scale","loanRatio","depositRatio","reserveRatio"]].merge(e,how="left",validate="1:1")
    assert d.notice.count()==len(EVENTS)
    export(320,d.sort_values(["bank","year"]))


def household():
    html=requests.get("https://www.federalreserve.gov/econres/notes/feds-notes/fintech-issued-personal-loans-in-the-us-accessible-20230830.htm",timeout=30)
    html.raise_for_status()
    shares=pd.read_html(io.BytesIO(html.content),keep_default_na=False)[3]
    assert "balances" in shares.columns[1]
    shares.columns=["state","fintech","ceiling"]
    shares.ceiling=shares.ceiling.eq("x").astype(int)
    raw=requests.get("https://www.federalreserve.gov/releases/z1/dataviz/download/zips/household-debt.zip",timeout=45)
    raw.raise_for_status()
    s=pd.read_csv(zipfile.ZipFile(io.BytesIO(raw.content)).open("household-debt-by-state.csv"))
    s["state"]=s.state_fips.map(dict(enumerate(CODES,1)))
    assert s.state.notna().all() and not s.state.eq("-").any()
    s=s[s.year.between(1999,2025)].merge(shares,on="state",validate="m:1")
    assert not s.duplicated(["state","year","qtr"]).any() and (s.low.le(s.high) | (s.high.isna() & s.low.eq(2.06))).all()
    s["quarter"]=s.year.astype(str)+"Q"+s.qtr.astype(str)
    print(shares.shape,s.state.unique(),s.ceiling.sum())
    export(321,s[["state","quarter","low","high","fintech","ceiling"]].sort_values(["state","quarter"]))


if __name__=="__main__":
    household()
    alliances(sys.argv[1])
