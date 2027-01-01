export const BEFORE = `class UserComponent {
  profile = '';

  ngOnInit() {
    // busca, log e formatação: três razões para mudar
    const user = { id: 1, name: 'João', email: 'joao@email.com' };
    console.log('Usuário carregado: ' + user.id);
    this.profile = user.name + ' <' + user.email + '>';
  }
}`;

export const AFTER = `class UserProfileService {
  loadProfile() {
    const user = this.users.getUser();
    this.logger.log(\`Usuário carregado: \${user.id}\`);
    return this.formatter.format(user);
  }
}

class SSingleResponsability {
  // a tela só exibe
  profile = inject(UserProfileService).loadProfile();
}`;
