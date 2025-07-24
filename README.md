# AISA Hompage

이 웹사이트는 [al-folio](https://github.com/alshedivat/al-folio)를 수정하여 만들었음.

## (Optional) Installing and Deploying for Local Tests

For local installation and deployment details please refer to [INSTALL.md](INSTALL.md).
Follow the section - *Local Setup (Legacy, no longer supported)*

### Summary

```bash
git clone git@github.com:ajou-aisa/ajou-aisa.github.io
cd ajou-aisa.github.io
bundle install
bundle exec jekyll serve
```

## Please Update Your Profile! (대학원 학생들 필수)

- **Todo #1:** [team page](https://github.com/ajou-aisa/ajou-aisa.github.io/tree/main/_team)를
`example.md` 및 `professor.md`를 참고하여, 각자 본인의 이름(e.g.,
yourname.md)에 해당하는 파일을 만들어 내용을 작성한 후, 업데이트할 것.

- **Todo #2:** 본인의 프로필 사진을 `assets/img/member`에 업로드할 것. 그림 크기는 120x150 비율이면 되며,
절대적인 크기와는 상관없이 scaling됨.

위와 관련된 모든 코드 수정은 아래처럼 git 명령어를 사용.

```bash
git add yourname.md assets/img/member/yourname.png
git commit -a
git push
```

## Publication  추가하는 방법
TBD

## Alumni 추가하는 방법

```bash
# 현재 위치가 repository root라 가정했을 때
git mv _team/younghwan.md alumni/
cd alumni
python update_to_csv.py # _data/alumni.csv가 업데이트된다.
git commit -a
git push
```

## Caution

수정사항이 발생했으면 꼭 git commit 등으로 반영하여 push해야 웹사이트에 반영됨.
