---
layout: page #if bibliography is needed
#layout: default

# Graduate students, please fill all the entries here
image: # upload your profile img at /assets/img/member
image_hidden: # secondary image when hovering mouse, works only if image is defined
name_en: Your Name
name_kr: 이름
position: # phd | ms | combined | faculty | postdoc | ug
interest: All about Computer System # LLM, Serving System, etc.
joined: 2025 # year
# optional fields
socials: # if none, please remove this block
    homepage: # if none, blank
    scholar_id: # if none, blank
    linkedin: # if none, blank
    github: # if none, blank
more_info: Glad to see you!

# This is for alumni (graduation, position, name_xx, degree, position)
graduation: # Feb 2025 if not graduated yet, please remain as blank
jobtitle: # Samsung

---

<div class="publications">
{% bibliography --query @inproceedings %}
</div>
