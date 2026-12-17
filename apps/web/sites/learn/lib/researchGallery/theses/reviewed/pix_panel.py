"""Comparable June and December municipal snapshots from Banco Central do Brasil.
Run with pandas and requests. Recheck month and keys even if the API returns 200.
"""
import json
from pathlib import Path
from tempfile import gettempdir
import requests
import pandas as pd
u="https://olinda.bcb.gov.br/olinda/servico/Pix_DadosAbertos/versao/v1/odata/TransacoesPixPorMunicipio(DataBase=@DataBase)"
def getpix(t):
    path=Path(gettempdir())/f"learn-pix-{t}.csv"
    if not path.exists():
        url=u+f"?@DataBase='{t}'&$filter=AnoMes%20eq%20{t}&$format=json&$top=6500&$select=AnoMes,Municipio_Ibge,Estado_Ibge,QT_PagadorPF,QT_PES_PagadorPF,QT_PES_RecebedorPJ,QT_RecebedorPJ"
        r=requests.get(url,timeout=22)
        r.raise_for_status()
        j=r.json()
        df=pd.DataFrame(j["value"])
        assert 5000<len(df)<6500 and df.AnoMes.eq(t).all() and '@odata.nextLink' not in j,(len(df),df.AnoMes.nunique())
        assert df.Municipio_Ibge.is_unique
        df.to_csv(path,index=False)
    table=pd.read_csv(path)
    assert table.Municipio_Ibge.is_unique and table.AnoMes.eq(t).all()
    return table
months=[202012,202106,202112,202206,202212,202306,202312,202406,202412,202506,202512,202606]
df=pd.concat([getpix(t) for t in months])
df=df.dropna(subset=["Municipio_Ibge","Estado_Ibge"]).sort_values(["Municipio_Ibge","AnoMes"])
assert not df.duplicated(["Municipio_Ibge","AnoMes"]).any()
assert (df.QT_PES_PagadorPF<=df.QT_PagadorPF).all()
cols=["Municipio_Ibge","AnoMes","Estado_Ibge","QT_PES_PagadorPF","QT_PagadorPF","QT_PES_RecebedorPJ"]
data=df[cols].astype("int64")
assert (data>=0).all().all() and data.shape==(66824,6)
header=["city","month","state","payers","payments","receivers"]
Path(__file__).with_name("322.json").write_text(json.dumps([header]+data.values.tolist(),separators=(",",":")))
